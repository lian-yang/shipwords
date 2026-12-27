"""Local Free AI Video effect desk. Radar is read-only. Only reviewed copy enters the site."""

import base64
import hashlib
import json
import re
import sys
import webbrowser
from datetime import UTC, date, datetime, timedelta
from email.utils import parsedate_to_datetime
from html import escape as esc
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qsl, urlsplit

SITE = Path(__file__).resolve().parents[1]
RADAR = Path.home() / ".keyword-scanner"
DRAFTS = Path.home() / ".local/state/freeaivideo/drafts.json"
LISTED = SITE / "src/listed-effects.json"
HOST = "127.0.0.1:54832"
CATEGORIES = {
    "camera-fx": "镜头特效",
    "pets": "宠物",
    "dance-music": "舞蹈音乐",
    "romance": "浪漫",
}
FIELDS = {
    "title": ("效果名称", 64),
    "lead": ("画面动作 · 同时用于生成", 320),
    "tip": ("照片要求", 160),
}
MOTION = re.compile(
    r"\b(danc(?:e|ing)|spin|zoom|drift|shake|transition|glow|freeze|hug|transformation|filter|effect|prank|makeover|photo trend|pet meme video|time lapse)\b",
    re.IGNORECASE,
)


def key(name):
    slug = re.sub("[^a-z0-9]+", "-", name.lower()).strip("-")
    return re.sub(r"(^ai-|-ai$|-trend$)", "", slug)


def discover():
    hits, status, news = {}, [], {}
    for path, label in [
        ("memes/terms.jsonl", "热梗雷达"),
        ("meme-intake/candidates.jsonl", "梗词采集"),
    ]:
        file = RADAR / path
        if not file.exists():
            status.append(label + "未找到")
            continue
        latest, skipped = "", 0
        for line in file.read_text().splitlines():
            try:
                item = json.loads(line)
            except json.JSONDecodeError:
                skipped += 1
                continue
            day = (item.get("last_seen") or item["ts"])[:10]
            latest = max(day, latest)
            name = (item.get("term") or item["name"]).strip()
            slug = key(name)
            if (
                not MOTION.search(name)
                or "-" not in slug
                or len(name) > 52
                or re.search(
                    r"https?:|\b(weather|golf|news|tariff)\b", name, re.IGNORECASE
                )
            ):
                continue
            for ref in item.get("meta", {}).get("news_rss", []):
                if ref.get("url"):
                    news[ref["url"]] = name
            row = hits.setdefault(
                "fx-" + slug, {"name": name, "day": day, "sources": set()}
            )
            row["day"] = max(day, row["day"])
            row["sources"].update(item.get("sources") or [item["source"]])
        status.append(
            f"{label} {latest or '暂无记录'}"
            + (f" · 跳过 {skipped} 条残缺记录" if skipped else "")
        )
    # RSS often replays years-old stories. Rank by publication date, never by repeat fetches.
    topics = {
        "black and white photo": "Black and White Photo",
        "3d figurine": "3D Figurine",
        "new year 2027 instagram transition": "New Year 2027 Transition",
        "ceiling collapse": "Ceiling Collapse",
        "hug your younger self": "Hug My Younger Self",
    }
    # Also extract new effect names from long headlines not present in the short-term index.
    named = re.compile(
        r"\bAI ((?:[a-z0-9-]+ ){1,4}(?:photo trend|filter|transition|dance|prank|transformation))\b",
        re.IGNORECASE,
    )
    articles = {}
    for feed in sorted((RADAR / "memes").glob("feed-*.jsonl"))[-14:]:
        for line in feed.read_text().splitlines():
            try:
                item = json.loads(line)
            except json.JSONDecodeError:
                continue
            if item["source"] != "news_rss" or not item.get("pub"):
                continue
            headline = item["term"]
            name = next(
                (
                    value
                    for phrase, value in topics.items()
                    if phrase in headline.lower()
                ),
                None,
            )
            name = name or news.get(item.get("url"))
            if not name and (match := named.search(headline)):
                name = match[1]
            if name:
                date = parsedate_to_datetime(item["pub"]).date().isoformat()
                articles.setdefault("fx-" + key(name), []).append(
                    (date, headline, name)
                )
    for uid, stories in articles.items():
        day, headline, name = max(stories)
        row = hits.setdefault(uid, {"name": name, "day": day, "sources": set()})
        row["sources"].add("news_rss")
        row["article"] = headline
        row["published"] = day
        if len(row["sources"]) == 1:
            row["day"] = day
    today = datetime.now(UTC).date()
    for row in hits.values():
        row["sources"] = sorted(row["sources"])
        row["age"] = (today - datetime.fromisoformat(row["day"]).date()).days
    # Without an article date, a single RSS fetch cannot establish recency.
    hits = {
        uid: row
        for uid, row in hits.items()
        if row["sources"] != ["news_rss"] or "published" in row
    }
    ordered = sorted(
        hits.items(),
        key=lambda pair: (
            pair[1]["age"] // 7,
            -len(pair[1]["sources"]),
            pair[1]["age"],
            pair[0],
        ),
    )
    return dict(ordered), "　/　".join(status)


def save(file, data):
    file.parent.mkdir(parents=True, exist_ok=True)
    tmp = file.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n")
    tmp.replace(file)


def version(row):
    return hashlib.sha256(json.dumps(row, sort_keys=True).encode()).hexdigest()


def mutate(form, hits, drafts, listed):
    action, uid = form["action"], form["id"]
    active = next((x for x in listed if x["id"] == uid), None)
    draft = suggested(uid, hits, drafts, active)
    if form["revision"] != version([active, draft]):
        raise ValueError("内容已变化，请刷新后重新核对。")
    if action == "save":
        if uid not in hits and not (draft or active):
            raise ValueError("候选不存在")
        public = {"id": uid, "category": form["category"]}
        if public["category"] not in CATEGORIES:
            raise ValueError("请选择分类")
        for field, (_, limit) in FIELDS.items():
            value = form[field].strip()
            if not value or len(value) > limit or not value.isascii() or "://" in value:
                raise ValueError("请填写完整的英文文案，不包含链接。")
            public[field] = value
        drafts[uid] = {
            "copy": public,
            "signal": hits.get(uid) or (draft and draft["signal"]),
        }
        save(DRAFTS, drafts)
        return "/preview?id=" + uid
    others = [x for x in listed if x["id"] != uid]
    if action == "list" and draft and form.get("review") == "yes":
        save(LISTED, [draft["copy"], *others])
        return "/?listed=" + uid
    if action == "hide" and active:
        if uid not in drafts:
            drafts[uid] = {"copy": active, "signal": hits.get(uid)}
            save(DRAFTS, drafts)
        save(LISTED, others)
        return "/?hidden=" + uid
    raise ValueError("请核对预览后操作")


def starter(hit):
    name = hit["name"]
    if name == "3D Figurine":
        return (
            "Miniature Reveal",
            "The camera arcs around the subject as it becomes a painted miniature on a tiny round stand.",
            "Choose one subject with a clear outline.",
            "camera-fx",
        )
    if name == "New Year 2027 Transition":
        return (
            "Midnight Spark",
            "Golden sparks sweep past the lens and reveal the same subject under distant fireworks.",
            "Use a photo with open sky above the subject.",
            "camera-fx",
        )
    if re.search("black and white", name, re.IGNORECASE):
        return (
            "Monochrome Reveal",
            "A soft sweep turns the photo black and white as the camera slowly pushes in.",
            "Choose a well-lit portrait with a simple background.",
            "camera-fx",
        )
    if re.search("pet|dog|cat", name, re.IGNORECASE):
        return (
            name,
            "The pet perks up, tilts its head and takes two playful steps toward the camera.",
            "Choose one pet with all four paws visible.",
            "pets",
        )
    if re.search("dance", name, re.IGNORECASE):
        return (
            name,
            "The subject steps to the side twice, bouncing both shoulders to the beat.",
            "Choose a single full-body photo with room to move.",
            "dance-music",
        )
    return (
        name,
        "",
        "Choose a sharply focused photo with one clear subject.",
        "camera-fx",
    )


def suggested(uid, hits, drafts, active):
    if uid in drafts:
        return drafts[uid]
    hit = hits.get(uid)
    if not active and hit and hit.get("copy"):
        return {"copy": hit["copy"], "signal": hit}
    return None


def dashboard():
    file = DRAFTS.parent / "pipeline.json"
    if not file.exists():
        return {}, {}
    state = json.loads(file.read_text())
    today = datetime.now().date()
    auto = {}
    by_source = {"TikTok": [], "CapCut": []}
    for uid, row in state["generated"].items():
        row["age"] = (today - date.fromisoformat(row["day"])).days
        prior = str(date.fromisoformat(row["day"]) - timedelta(days=7))
        if prior in row["history"]:
            row["delta"] = row["count"] - row["history"][prior]
        by_source[row["sources"][0]].append((uid, row))
    # Interleave sources. Posts and uses are not comparable units.
    for group in by_source.values():
        group.sort(key=lambda x: (x[1]["age"], -x[1].get("delta", 0), -x[1]["count"]))
    while any(by_source.values()):
        for group in by_source.values():
            if group:
                uid, row = group.pop(0)
                auto[uid] = row
    return auto, state


def samples():
    return json.loads((SITE / "src/effect-samples.json").read_text())


def has_sample(row):
    sample = samples().get(row["id"])
    return sample is not None and sample["lead"] == row["lead"]


def sample_preview(row):
    if not has_sample(row):
        return "<small>No sample yet. Results may vary.</small>"
    clip = SITE / "public/examples" / (row["id"] + ".mp4")
    content = base64.b64encode(clip.read_bytes()).decode("ascii")
    return f'<video src="data:video/mp4;base64,{content}" muted controls playsinline loop></video>'


TEMPLATE_EVENTS = json.loads((SITE / "src/template-events.json").read_text())


def commercial(c):
    v = {key: c.get(name, 0) for key, name in TEMPLATE_EVENTS.items()}
    v["blocked"] = sum(
        v["blocked_" + reason] for reason in ("login", "purchase", "error")
    )
    v["unresolved"] = max(0, v["blocked"] - v["blocked_recovered"])
    return v


def commercial_panel(c):
    v = commercial(c)
    if not any(v.values()):
        return "<small>暂无专项事件，不能判断试用资格及受阻情况。</small>"
    return (
        "<details><summary>选图 {photo_chosen} · 上传后受阻 {blocked} · 未见同页提交约 {unresolved} · 查看积分包 {pack_intent}</summary>"
        "<small>首次资格 · 每日可用 {access_daily} · 注册券可用 {access_voucher} · 需登录 {access_login} · 积分足够 {access_credits} · 积分不足 {access_purchase} · 异常 {access_error}</small>"
        "<small>每日试用不可用 · 全站用完 {quota_site} · 仅访客受限 {quota_visitor}。可与注册券重叠。</small>"
        "<small>需求 · 动作示意 {motion_preview} · 播放后选图 {photo_after_play} · 图片无效 {photo_invalid} · 上传失败 {upload_failed}</small>"
        "<small>首次受阻 · 登录 {blocked_login} · 积分不足 {blocked_purchase} · 异常 {blocked_error} · 同页恢复提交 {blocked_recovered}。差值仅估算，跨页及跨日可能有偏差。</small>"
        "<small>登录点击 {signin_intent} · 新领券 {voucher_granted} · 勾选积分 {credit_intent} · 提交失败 {submit_failed}</small>"
        "<small>提交成功 · 每日 {start_daily} · 注册券 {start_voucher} · 积分 {start_paid}。使用积分不代表新增订单。</small></details>"
    ).format(**v)


def launch_panel(week):
    if not week:
        return ""
    days = week["included"]
    status = f"已回传 {days}/7 天" if days < 7 else "首周复盘已完成"
    result = f"<p>上线首周 · {status}</p><details><summary>{week['start']} 至 {week['end']} · {len(week['pages'])} 个模板</summary>"
    if days < 7:
        result += f"<small>按上海时区统计上线后七个完整自然日，预计 {week['expected']} 10:15 汇总。</small>"
    result += "<small>事件次数，非独立用户。支付回访需与订单核对。</small>"
    for row in week["pages"].values():
        result += f"<article><div><b>{esc(row['name'])}</b><small>{esc(row['action'])}</small>"
        if days:
            c = row["counts"]
            result += f"<small>浏览 {c['template_view']} · 播放 {c['template_play']} · 上传 {c['template_photo_ready']} · 提交 {c['generate_started']} · 成功 {c['result_ready']} · 失败 {c['result_failed']} · 下载 {c['template_download']} · 结账 {c['checkout_start']} · 支付回访 {c['template_payment_confirmed']}</small>"
            result += commercial_panel(c)
        result += "</div></article>"
    return result + "</details>"


def review_panel(state):
    ga = state.get("GA4")
    if not ga:
        return "<p>七天复盘等待 GA4 数据</p>"
    pages = ga["pages"]
    tracked = [r for r in pages.values() if r["first"]]
    summary = (
        f"{len(tracked)} 个模板已观察" if tracked else "尚无模板浏览事件，暂不判断转化"
    )
    intro = launch_panel(state.get("launch_week")) or f"<p>{summary}</p>"
    result = f"<h2>七天复盘</h2>{intro}<details><summary>滚动统计 · {ga['start']} 至 {ga['end']} · 查看明细</summary>"
    result += "<small>上海时区 · 每日滚动，留两天回传时间。首次观察到模板浏览后开始计时。下方为事件次数，支付回访仅供参考，到账以订单为准。</small>"
    if ga["threshold"]:
        result += "<small>GA4 可能应用数据阈值，部分事件未显示。</small>"
    titles = {
        "/effects/" + item["id"]: item["title"]
        for item in json.loads(LISTED.read_text())
    }
    for path, row in sorted(pages.items(), key=lambda pair: pair[0] not in titles):
        c = row["counts"]
        result += f"<article><div><b>{esc(titles.get(path, path))}</b><small>页面浏览 {c['page_view']} · {esc(row['action'])}</small>"
        if row["first"]:
            result += f"<small>首次观察 {row['first']} · 模板浏览 {c['template_view']} · 详情页播放 {c.get('template_play', 0)} · 上传 {c['template_photo_ready']} · 提交 {c['generate_started']} · 成功 {c['result_ready']} · 失败 {c['result_failed']} · 下载 {c['template_download']} · 结账 {c['checkout_start']} · 支付回访 {c['template_payment_confirmed']}</small>"
            result += commercial_panel(c)
        result += "</div></article>"
    return result + "</details>"


def evidence(hit):
    if "count" in hit:
        src = hit["sources"][0]
        metric = "帖" if src == "TikTok" else "次使用"
        change = (
            f" · 七天变化 {hit['delta']:+,}" if "delta" in hit else " · 暂无七天对比"
        )
        return (
            esc(f"{src} · 累计约 {hit['count']:,} {metric}")
            + "<br>"
            + esc(f"{hit['day']}{change}")
        )
    sources = " + ".join(hit["sources"])
    signal = "单源线索" if len(hit["sources"]) == 1 else "多源命中"
    kind = "原文" if hit.get("published") and hit["day"] == hit["published"] else "采集"
    return esc(f"{kind} {hit['day']} · {signal} · {sources}")


def page(path, query, hits, status, drafts, listed, state):
    live = {row["id"]: row for row in listed}
    if path == "/":
        out = "<h1>今天做哪个效果？</h1>"
        if state:
            stale = datetime.now().astimezone() - datetime.fromisoformat(
                state["attempt"]
            ) > timedelta(hours=36)
            broken = list(state["errors"])
            if stale or broken:
                out += f"<aside>{esc('、'.join(broken)) or '每日采集'} 未更新，保留上次记录。请核对日期。</aside>"
        if query.get("listed") in live:
            out += f"<aside>已本地上架 · /effects/{esc(query['listed'])}　构建后生效，未发布到线上。</aside>"
        if query.get("hidden") in drafts:
            out += "<aside>已本地下架，草稿保留。</aside>"
        fresh, archive, automatic, extra = [], [], [], []
        guides = {key(p.stem) for p in (SITE / "src/routes").glob("*.tsx")}
        for uid, hit in hits.items():
            if uid in drafts or uid in live:
                continue
            label = " · 已有指南" if uid[3:] in guides else ""
            ready = "copy" in hit
            name = hit["copy"]["title"] if ready else hit["name"]
            link = (
                f'<a href="/preview?id={uid}">预览草稿 →</a>'
                if ready
                else f'<a href="/edit?id={uid}">建草稿 →</a>'
            )
            card = f"<article><div><b>{esc(name)}</b><small>{evidence(hit)}{label}</small></div>{link}</article>"
            if hit["age"] >= 7:
                archive.append(card)
            elif "url" in hit and not ready:
                extra.append(card)
            elif ready:
                automatic.append(card)
            else:
                fresh.append(card)
        out += "<p>自动草稿 · 审核后才可本地上架</p>"
        out += "".join((automatic + fresh)[:3]) or "<p>暂无新线索</p>"
        out += review_panel(state)
        managed = ""
        for uid in dict.fromkeys([*drafts, *live]):
            row = drafts[uid]["copy"] if uid in drafts else live[uid]
            label = (
                "草稿"
                if uid not in live
                else "本地已上架"
                if live[uid] == row
                else "已有修改待预览"
            )
            watch = (
                f'<a href="/preview?id={uid}">看样片</a>'
                if uid in drafts and has_sample(row)
                else ""
            )
            managed += f'<article><div><b>{esc(row["title"])}</b><small>{label}</small></div>{watch}<a href="/edit?id={uid}">管理 →</a></article>'
        if managed:
            out += f"<details><summary>我的模板</summary>{managed}</details>"
        sources = " · ".join(
            f"{src} {state[src]['rows']} 条（{state[src]['day']}）"
            for src in ("TikTok", "CapCut")
            if src in state
        )
        out += f"<details><summary>更多线索与数据来源</summary><p>{sources}</p><small>{esc(status)} · UTC</small><p>平台数据为观察日累计值。TikTok 按帖子数，CapCut 只看单素材使用次数，分别排序。匹配动作后生成原创草稿，未匹配的雷达线索可手动建稿。</p>{''.join((automatic + fresh)[3:])}<details><summary>其他平台线索（{len(extra)}）</summary>{''.join(extra)}</details><h2>历史参考</h2>{''.join(archive)}</details>"
        return out
    uid = query["id"]
    active = live.get(uid)
    draft = suggested(uid, hits, drafts, active)
    hit = hits.get(uid) or (draft and draft["signal"])
    data = draft["copy"] if draft else active
    hidden = f'<input type=hidden name=id value="{esc(uid)}"><input type=hidden name=revision value="{version([active, draft])}">'
    out = '<a href="/">← 返回模板库</a>'
    if path == "/preview" and draft:
        if hit and not hit.get("url"):
            out += f"<aside>{esc(hit['name'])}<small>{evidence(hit)}</small>{esc(hit.get('article', ''))}</aside>"
        if hit and hit.get("url"):
            out += f'<aside>灵感来源 · {esc(hit["name"])}<small>{evidence(hit)}</small><a href="{esc(hit["url"])}" target="_blank" rel="noreferrer">查看平台原页 ↗</a></aside>'
        caption = "Sample · 480p · 4s" if has_sample(data) else "Experimental"
        out += f"""<h1>模板预览</h1><p>预览不扣积分</p>
        <section lang="en"><em>{caption}</em><h1>{esc(data["title"])}</h1><p>{esc(data["lead"])}</p>
        {sample_preview(data)}<p>{esc(data["tip"])}</p><button disabled>Choose a photo</button></section>
        <p>{CATEGORIES[data["category"]]} · /effects/{esc(uid)}</p>
        """
        if active == data:
            return out + f'<a href="/edit?id={esc(uid)}">编辑模板 →</a>'
        out += f"""<form method=post action="/">{hidden}<label><input type=checkbox required name=review value=yes> 已核对动作、素材权利和英文文案</label>
        <button name=action value=list>确认本地上架</button>　<a href="/edit?id={esc(uid)}">继续编辑</a></form>"""
        return out
    if path != "/edit" or not (data or hit):
        raise KeyError
    if not data:
        title, lead, tip, category = starter(hit)
        data = {
            "title": "" if "url" in hit else title,
            "lead": lead,
            "tip": tip,
            "category": category,
        }
    out += "<h1>编辑模板</h1>"
    if hit and hit.get("url"):
        out += f'<aside>{esc(hit["name"])}<small>{evidence(hit)}</small><a href="{esc(hit["url"])}" target="_blank" rel="noreferrer">查看平台原页 ↗</a></aside>'
    elif hit:
        out += f"<aside>{esc(hit['name'])}<small>{evidence(hit)}</small>{esc(hit.get('article', ''))}</aside>"
    out += f'<p>用英文写清一张照片在四秒内的变化。预填的是创意建议。</p><form method=post action="/">{hidden}'
    for field, (label, limit) in FIELDS.items():
        out += f'<label>{label}<textarea rows="{3 if field == "lead" else 1}" name="{field}" required maxlength="{limit}">{esc(data[field])}</textarea></label>'
    out += "<label>分类<select name=category>"
    for cat, label in CATEGORIES.items():
        checked = "selected" if cat == data["category"] else ""
        out += f'<option value="{cat}" {checked}>{label}</option>'
    out += (
        "</select></label><button name=action value=save>保存并预览 →</button></form>"
    )
    if active:
        out += f'<details><summary>上架管理</summary><form method=post action="/">{hidden}<button name=action value=hide>本地下架并保留草稿</button></form></details>'
    return out


def inbox():
    hits, status = discover()
    auto, state = dashboard()
    for uid, hit in hits.items():
        if hit["age"] < 7 and uid not in auto:
            title, lead, tip, category = starter(hit)
            if lead and title.isascii():
                hit["copy"] = {
                    "id": uid,
                    "title": title,
                    "lead": lead,
                    "tip": tip,
                    "category": category,
                }
    unmatched = {}
    for src in ("TikTok", "CapCut"):
        for uid, row in state.get(src, {}).get("unmatched", {}).items():
            row["age"] = (datetime.now().date() - date.fromisoformat(row["day"])).days
            unmatched[uid] = row
    # Give the first two platform slots to different channels, then show a radar idea.
    hits = {**dict(list(auto.items())[:2]), **hits, **auto, **unmatched}
    return hits, status, state


class Desk(BaseHTTPRequestHandler):
    def do_GET(self):
        self.handle_page(False)

    def do_POST(self):
        self.handle_page(True)

    def handle_page(self, post):
        if self.headers.get("Host") != HOST or (
            post and self.headers.get("Origin") != "http://" + HOST
        ):
            return self.send_error(403)
        route = urlsplit(self.path)
        if route.path not in ("/", "/edit", "/preview"):
            return self.send_error(404)
        hits, status, state = inbox()
        drafts = json.loads(DRAFTS.read_text()) if DRAFTS.exists() else {}
        listed = json.loads(LISTED.read_text())
        try:
            if post:
                length = int(self.headers["Content-Length"] or 0)
                if not 0 < length < 8192:
                    return self.send_error(400)
                form = dict(parse_qsl(self.rfile.read(length).decode()))
                location = mutate(form, hits, drafts, listed)
                self.send_response(303)
                self.send_header("Location", location)
                self.end_headers()
                return
            body = page(
                route.path,
                dict(parse_qsl(route.query)),
                hits,
                status,
                drafts,
                listed,
                state,
            )
        except KeyError:
            return self.send_error(404)
        except ValueError as error:
            return self.send_error(400, explain=str(error))
        html = (
            Path(__file__)
            .with_name("effects.html")
            .read_text()
            .replace("<!--desk-->", body)
        )
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header(
            "Content-Security-Policy",
            "default-src 'none'; media-src data:; style-src 'unsafe-inline'; frame-ancestors 'none'; form-action 'self'",
        )
        self.end_headers()
        self.wfile.write(html.encode())


if __name__ == "__main__":
    with HTTPServer(("127.0.0.1", 54832), Desk) as server:
        print("本地模板后台 http://" + HOST, flush=True)
        if "--open" in sys.argv:
            webbrowser.open("http://" + HOST)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("模板后台已关闭")
