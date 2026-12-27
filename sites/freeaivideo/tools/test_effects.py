import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from tools import effects


class DeskTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        root = Path(temp.name)
        radar = root / "memes"
        radar.mkdir()
        patcher = patch.multiple(
            effects, RADAR=root, DRAFTS=root / "draft.json", LISTED=root / "listed.json"
        )
        patcher.start()
        self.addCleanup(patcher.stop)
        article = {
            "source": "news_rss",
            "term": "How to do the AI Paper Moon Transition",
            "pub": "Tue, 14 Oct 2025 07:00:00 GMT",
        }
        (radar / "feed-2026-12-20.jsonl").write_text(json.dumps(article))
        self.hits, _ = effects.discover()

    def test_replayed_headline_keeps_publication_date(self):
        self.assertEqual(self.hits["fx-paper-moon-transition"]["day"], "2025-10-14")

    def test_changing_a_motion_detaches_its_previous_sample(self):
        uid, sample = next(iter(effects.samples().items()))
        self.assertTrue(effects.has_sample({"id": uid, "lead": sample["lead"]}))
        self.assertFalse(effects.has_sample({"id": uid, "lead": "New direction."}))

    def test_only_reviewed_revision_enters_catalog(self):
        uid = "fx-paper-moon-transition"
        drafts = {}
        form = {
            "id": uid,
            "action": "save",
            "revision": effects.version([None, None]),
            "title": "Moon",
            "category": "camera-fx",
            "lead": "Moon rises.",
            "tip": "Open sky.",
        }
        effects.mutate(form, self.hits, drafts, [])
        self.assertFalse(effects.LISTED.exists())
        preview = {
            "id": uid,
            "action": "list",
            "revision": effects.version([None, drafts[uid]]),
            "review": "yes",
        }
        effects.mutate(
            dict(form, revision=preview["revision"], title="Paper Moon"),
            self.hits,
            drafts,
            [],
        )
        with self.assertRaises(ValueError):
            effects.mutate(preview, self.hits, drafts, [])
        preview["revision"] = effects.version([None, drafts[uid]])
        effects.mutate(preview, self.hits, drafts, [])
        self.assertEqual(json.loads(effects.LISTED.read_text()), [drafts[uid]["copy"]])


class DailyTest(unittest.TestCase):
    def test_deduplicates_repeated_creator_cards_and_counts_weekly_growth(self):
        from tools.effect_pipeline import select, tiktok

        card = "<p>Laser Eyes</p><p>2.1M posts</p>"
        rows = list(dict.fromkeys(tiktok(card * 2)))
        old = select("TikTok", {}, "2026-12-13", rows)
        new = select(
            "TikTok", old, "2026-12-20", list(tiktok(card.replace("2.1M", "2.3M")))
        )
        self.assertEqual(old["rows"], 1)
        h = new["items"]["fx-neon-eyes"]["history"]
        self.assertEqual(h["2026-12-20"] - h["2026-12-13"], 200000)

    def test_guide_views_do_not_start_the_first_template_week(self):
        from datetime import date

        from tools.effect_pipeline import review

        days = {
            "2026-12-11": {"page_view": 50},
            "2026-12-12": {"template_view": 2},
            "2026-12-18": {"result_ready": 1},
        }
        self.assertIn("观察中", review(days, date(2026, 12, 17))["action"])
        week = review(days, date(2026, 12, 18))
        self.assertEqual(week["first"], "2026-12-12")
        self.assertEqual(week["counts"]["page_view"], 0)
        self.assertIn("下载", week["action"])

    def test_first_week_ends_even_without_a_view_and_excludes_partial_release_day(self):
        from datetime import date

        from tools.effect_pipeline import launch_week

        launch = {
            "version": 96,
            "deployed": "2026-12-20T16:04:06+08:00",
            "templates": {"/a": "A", "/b": "B"},
        }
        events = {
            "/a": {
                "2026-12-20": {"template_view": 4},
                "2026-12-28": {"template_view": 5},
            },
            "/b": {"2026-12-27": {"template_view": 1, "template_photo_ready": 1}},
        }
        result = launch_week(launch, events, date(2026, 12, 28), False)
        self.assertEqual(result["included"], 7)
        self.assertEqual(result["pages"]["/a"]["counts"]["template_view"], 0)
        self.assertEqual(result["pages"]["/b"]["counts"]["template_view"], 1)
        self.assertNotIn("观察中", result["pages"]["/b"]["action"])

    def test_week_separates_trial_exhaustion_from_unresolved_demand(self):
        from datetime import date

        from tools.effect_pipeline import launch_week
        from tools.effects import launch_panel

        launch = {
            "version": 96,
            "deployed": "2026-12-20T16:04:06+08:00",
            "templates": {"/a": "A"},
        }
        events = {
            "/a": {
                "2026-12-23": {
                    "template_view": 4,
                    "template_quota_site": 4,
                    "template_access_login": 3,
                    "template_access_voucher": 1,
                    "template_photo_chosen": 3,
                    "template_blocked_login": 2,
                    "template_blocked_recovered": 1,
                    "template_start_voucher": 1,
                    "template_pack_intent": 1,
                }
            }
        }
        week = launch_week(launch, events, date(2026, 12, 27), False)
        panel = launch_panel(week)
        self.assertIn("先查登录", panel)
        self.assertIn("全站用完 4", panel)
        self.assertIn("选图 3 · 上传后受阻 2 · 未见同页提交约 1 · 查看积分包 1", panel)
