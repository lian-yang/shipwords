"""Read public effect listings and aggregate GA4. Never writes the site catalog."""

import html
import json
import os
import re
import subprocess
import sys
from datetime import date, datetime, timedelta
from itertools import pairwise
from pathlib import Path
from zoneinfo import ZoneInfo

from tools import effects as desk

ROOT = desk.DRAFTS.parent
ZONE = ZoneInfo("Asia/Shanghai")
SOURCES = {
    "TikTok": "https://effecthouse.tiktok.com/top-creators",
    "CapCut": "https://www.capcut.com/template",
}
# Each recipe describes original motion. Source captions and media stay out of public copy.
RECIPES = [
    (
        r"(?:pet|cat|dog).{0,25}sunglasses|sunglasses.{0,25}(?:pet|dog|cat)",
        "Pet Street Style",
        "A tiny cap drops gently into place and sunglasses slide onto the pet's nose. The pet lifts its chin for a playful pose.",
        "Use a front-facing pet portrait with both ears visible.",
        "pets",
    ),
    (
        r"rainbow.{0,12}(?:breath|mist|exhale)",
        "Rainbow Breath",
        "The subject exhales a small ribbon of rainbow mist. It curls in the air and fades as the subject smiles.",
        "Use a clear side portrait with empty space in front of the face.",
        "camera-fx",
    ),
    (
        r"(?:laser|glowing|neon) eyes",
        "Neon Eyes",
        "Both eyes light up in cyan, casting two narrow rays into the sky as the camera slowly pulls back.",
        "Choose a portrait with both eyes clearly visible.",
        "camera-fx",
    ),
    (
        r"slice a photo|photo (?:strip|slice)",
        "Photo Slice",
        "The picture separates into three floating horizontal strips that glide apart, then lock together precisely.",
        "Choose one centered subject against a clean backdrop.",
        "camera-fx",
    ),
    (
        r"slow[ -]?mo",
        "Slow Motion Push",
        "The camera eases toward the subject in slow motion. A gentle breeze moves loose details while the background softens.",
        "Use an outdoor portrait with hair or fabric visible.",
        "camera-fx",
    ),
    (
        r"camera recorder|record effect",
        "Camera Focus",
        "A handheld camera gently drifts, briefly loses focus, then snaps back to the subject in sharp detail.",
        "Choose a subject separated from the background.",
        "camera-fx",
    ),
]


def tiktok(text):
    # Pair the effect name with its own posts, never the creator's total effect uses.
    labels = re.findall(r"<p\b[^>]*>([^<]+)</p>", text)
    for title, metric in pairwise(labels):
        match = re.fullmatch(r"([\d.]+)([KMB]?) posts", metric)
        if match:
            scale = {"": 1, "K": 1000, "M": 1000000, "B": 1000000000}[match[2]]
            yield html.unescape(title), int(float(match[1]) * scale), SOURCES["TikTok"]


def capcut(text):
    payload = html.unescape(text)
    seen = set()
    for match in re.finditer('"videoTemplates":', payload):
        rows, _ = json.JSONDecoder().raw_decode(payload[match.end() :])
        for row in rows:
            url = row["templateURL"]
            if (
                row["structuredData"]["clipsCount"] != 1
                or url in seen
                or not re.fullmatch(
                    r"https://www.capcut.com/template-detail/[^/?#]+/\d+", url
                )
            ):
                continue
            seen.add(url)
            yield (
                (row["title"] + " " + row["titleDesc"]).strip(),
                int(row["useCount"]),
                url,
            )


def collect(source, previous, today):
    text = subprocess.run(
        [
            "/usr/bin/curl",
            "--disable",
            "--fail",
            "--silent",
            "--max-time",
            "22",
            "--max-filesize",
            "4000000",
            SOURCES[source],
        ],
        capture_output=True,
        check=True,
    ).stdout.decode()
    rows = list(dict.fromkeys((tiktok if source == "TikTok" else capcut)(text)))
    if not rows:
        raise ValueError("未获取效果列表")
    return select(source, previous, today, rows)


def select(source, previous, today, rows):
    candidates = {}
    unmatched = {}
    for name, count, url in sorted(rows, key=lambda x: -x[1]):
        for rule, title, lead, tip, category in RECIPES:
            if not re.search(rule, name, re.IGNORECASE):
                continue
            uid = "fx-" + desk.key(title)
            if uid in candidates:
                break
            signal = {
                "name": name[:95],
                "day": today,
                "sources": [source],
                "count": count,
                "url": url,
            }
            prior = previous.get("items", {}).get(uid)
            # Avoid measuring the difference between two different CapCut templates.
            if prior and (prior["url"], prior["name"]) == (url, signal["name"]):
                history = prior["history"].copy()
            else:
                history = {}
            history[today] = count
            signal["history"] = dict(sorted(history.items())[-15:])
            signal["copy"] = {
                "id": uid,
                "title": title,
                "lead": lead,
                "tip": tip,
                "category": category,
            }
            candidates[uid] = signal
            break
        else:
            # Keep new, unrecognized effects accessible without publishing raw titles.
            identity = name if source == "TikTok" else url
            uid = "fx-" + source.lower() + "-" + desk.version(identity)[:12]
            unmatched[uid] = {
                "day": today,
                "sources": [source],
                "name": name[:95],
                "url": url,
                "count": count,
            }
    return {
        "day": today,
        "rows": len(rows),
        "items": candidates,
        "unmatched": unmatched,
    }


def paths():
    static = re.findall(
        r"path: '(/[^']+)'", (desk.SITE / "src/photo-effects.ts").read_text()
    )
    return static + [
        "/effects/" + row["id"] for row in json.loads(desk.LISTED.read_text())
    ]


EVENTS = [
    *desk.TEMPLATE_EVENTS.values(),
    "page_view",
    "template_view",
    "template_play",
    "template_photo_ready",
    "generate_started",
    "result_ready",
    "result_failed",
    "template_download",
    "checkout_start",
    "template_payment_confirmed",
]


def report(end, urls):
    # Reuse the workbench's restricted transport, private file checks and read-only scope.
    sys.path.insert(0, os.environ["CHUHAI_WORKBENCH"])
    import ga4_general_read as g
    from ga4_birthday_read import PROPERTY_ID

    config = Path.home() / "Library/Application Support/出海工作台"
    token = g._response(
        g._request,
        g.TOKEN_HOST,
        "/token",
        {"Content-Type": "application/x-www-form-urlencoded"},
        g.urlencode(g._credentials(config, g.CREDENTIAL_FILENAME)).encode(),
    )
    if token.get("scope", g.READ_SCOPE) != g.READ_SCOPE or not g._credential(
        token.get("access_token")
    ):
        raise ValueError("只读授权不可用")
    body = {
        "dateRanges": [
            {"startDate": str(end - timedelta(days=27)), "endDate": str(end)}
        ],
        "dimensions": [{"name": d} for d in ["date", "pagePath", "eventName"]],
        "metrics": [{"name": "eventCount"}],
        "dimensionFilter": {
            "andGroup": {
                "expressions": [
                    {
                        "filter": {
                            "fieldName": "hostName",
                            "stringFilter": {
                                "matchType": "EXACT",
                                "value": "www.freeaivideo.app",
                            },
                        }
                    },
                    {
                        "filter": {
                            "fieldName": "pagePath",
                            "inListFilter": {"values": urls, "caseSensitive": True},
                        }
                    },
                    {
                        "filter": {
                            "fieldName": "eventName",
                            "inListFilter": {"values": EVENTS, "caseSensitive": True},
                        }
                    },
                ]
            }
        },
    }
    r = g._response(
        g._request,
        g.GA4_DATA_HOST,
        f"/v1beta/properties/{PROPERTY_ID}:runReport",
        {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token["access_token"],
        },
        json.dumps(body).encode(),
    )
    meta = r["metadata"]
    rows = r.get("rows", [])
    if (
        meta["timeZone"] != ZONE.key
        or meta.get("dataLossFromOtherRow")
        or meta.get("samplingMetadatas")
        or len(rows) != r.get("rowCount", 0)
    ):
        raise ValueError("GA4 数据不完整")
    data = {p: {} for p in urls}
    for row in rows:
        d, path, event = [v["value"] for v in row["dimensionValues"]]
        day = datetime.strptime(d, "%Y%m%d").date()
        data[path].setdefault(str(day), {})[event] = int(
            row["metricValues"][0]["value"]
        )
    return data, meta.get("subjectToThresholding", False)


def review(days, end, first=None):
    start = end - timedelta(days=6)
    observed = [
        date.fromisoformat(d)
        for d, events in days.items()
        if events.get("template_view")
    ]
    if first:
        observed.append(date.fromisoformat(first))
    first = min(observed) if observed else None
    counts = {
        k: sum(r.get(k, 0) for d, r in days.items() if str(start) <= d <= str(end))
        for k in EVENTS
    }
    if not first:
        action = "尚无模板浏览事件，先核对上线和埋点"
    elif first > start:
        action = f"观察中，首个七天窗口截至 {first + timedelta(days=6)}"
    else:
        action = recommendation(counts)
    return {"first": str(first) if first else None, "action": action, "counts": counts}


def recommendation(counts):
    v = desk.commercial(counts)
    if not counts["template_view"]:
        action = "本周无模板浏览，检查入口和埋点"
    elif counts["result_failed"] > counts["result_ready"]:
        action = "先排查生成失败"
    elif counts["template_payment_confirmed"]:
        action = "已有支付回访，核对订单后再扩展"
    elif counts["checkout_start"]:
        action = "已发起结账，核对订单与回访"
    elif v["blocked_error"] or v["submit_failed"] or v["access_error"]:
        action = "先排查资格查询、验证或提交异常"
    elif v["unresolved"]:
        action = (
            "有选图需求，先查登录和领券衔接"
            if v["blocked_login"] > v["blocked_purchase"]
            else "有选图需求，先查积分不足后的购买入口"
        )
    elif v["pack_intent"] or v["credit_intent"]:
        action = "已有积分意愿，核对积分使用与结账路径"
    elif v["upload_failed"] or v["photo_invalid"]:
        action = "有选图需求，先查图片要求和上传失败"
    elif counts["result_ready"]:
        action = "检查成片下载和购买入口"
    elif counts["template_photo_ready"]:
        action = "检查生成提交和结果回传"
    else:
        action = "检查照片要求和上传入口"
    return action


def launch_week(launch, data, through, threshold):
    # Use whole days in the property's timezone. A quiet launch also gets a report.
    start = datetime.fromisoformat(launch["deployed"]).astimezone(
        ZONE
    ).date() + timedelta(days=1)
    end = start + timedelta(days=6)
    included = max(0, min(7, (through - start).days + 1))
    pages = {}
    for path, name in launch["templates"].items():
        days = {
            day: events
            for day, events in data[path].items()
            if str(start) <= day <= str(min(through, end))
        }
        row = review(days, end)
        row["name"] = name
        if included < 7:
            row["action"] = "数据回传中" if included == 0 else "观察中，暂不判断转化"
        elif threshold:
            row["action"] = "GA4 可能隐藏低流量事件，请先核对数据阈值"
        elif not row["first"]:
            row["action"] = (
                "有页面访问，先查埋点"
                if row["counts"]["page_view"]
                else "没有页面访问记录，先查入口和曝光"
            )
        else:
            row["action"] = recommendation(row["counts"])
        pages[path] = row
    return {
        "version": launch["version"],
        "start": str(start),
        "end": str(end),
        "expected": str(end + timedelta(days=2)),
        "included": included,
        "threshold": threshold,
        "pages": pages,
    }


def run():
    today = datetime.now(ZONE).date()
    end = today - timedelta(days=2)
    file = ROOT / "pipeline.json"
    state = json.loads(file.read_text()) if file.exists() else {}
    state["attempt"] = datetime.now(ZONE).isoformat(timespec="minutes")
    errors = {}
    for source in SOURCES:
        try:
            state[source] = collect(source, state.get(source, {}), str(today))
        except (
            OSError,
            subprocess.SubprocessError,
            ValueError,
            KeyError,
            TypeError,
        ) as exc:
            errors[source] = type(exc).__name__
    try:
        launch_file = ROOT / "launch.json"
        launch = json.loads(launch_file.read_text()) if launch_file.exists() else None
        urls = paths()
        if launch:
            urls = list(dict.fromkeys([*urls, *launch["templates"]]))
        data, threshold = report(end, urls)
        if launch:
            archive = ROOT / "reviews" / f"launch-{launch['version']}.json"
            if archive.exists():
                week = json.loads(archive.read_text())
            else:
                week = launch_week(launch, data, end, threshold)
                cutoff = date.fromisoformat(week["end"])
                if date.fromisoformat(week["start"]) < end - timedelta(days=27):
                    history, limited = report(cutoff, list(launch["templates"]))
                    week = launch_week(launch, history, cutoff, limited)
                if week["included"] == 7:
                    desk.save(archive, week)
            state["launch_week"] = week
        previous = state.get("GA4", {}).get("pages", {})
        pages = {
            p: review(days, end, previous.get(p, {}).get("first"))
            for p, days in data.items()
        }
        state["GA4"] = {
            "start": str(end - timedelta(days=6)),
            "end": str(end),
            "pages": pages,
            "threshold": threshold,
        }
        desk.save(ROOT / "reviews" / f"{end}.json", state["GA4"])
    except (OSError, ImportError, ValueError, RuntimeError, KeyError, TypeError) as exc:
        errors["GA4"] = type(exc).__name__
    # Keep generated drafts even when a platform rotates its featured selection.
    drafts = state.get("generated", {})
    for src in SOURCES:
        drafts.update(state.get(src, {}).get("items", {}))
    state["generated"] = drafts
    state["errors"] = errors
    desk.save(file, state)
    print(state["attempt"], {k: state.get(k, {}).get("rows") for k in SOURCES}, errors)
    return int(bool(errors))


if __name__ == "__main__":
    sys.exit(run())
