import copy
import json
import unittest

from jsonschema import ValidationError

from scripts.validate_verification_records import CONTRACT, DIRECTORY, validate_manual
from scripts.verify_gsm8k import ROOT, project_pilot_card


class RecordTests(unittest.TestCase):
    def setUp(self):
        self.arc = json.loads((DIRECTORY / "arc-agi-2.json").read_bytes())

    def test_every_manual_record(self):
        for path in DIRECTORY.glob("*.json"):
            with self.subTest(path=path):
                validate_manual(json.loads(path.read_bytes()))

    def test_3dsrbench_refuted_card_claim(self):
        record = json.loads((DIRECTORY / "3dsrbench.json").read_bytes())
        finding, = record["results"]
        self.assertEqual((finding["status"], finding["reason"]), ("failed", "SCORER_BEHAVIOR_MISMATCH"))
        observed = finding["observed"]
        self.assertEqual(observed["hits"], [1, 1, 1, 0])
        self.assertEqual(observed["groups"], {"VIN6MS3J": 1, "VIN6MS3J-flip": 0})
        self.assertEqual(observed["overallPercent"], 50.0)

    def test_public_3dsrbench_scoring_copy(self):
        path = ROOT / "content/benchmarks/3dsrbench/benchmark.json"
        card = project_pilot_card(path.read_bytes(), path.with_name("samples.json").read_bytes())
        steps = card["embodied"]["taskExample"]["steps"]
        self.assertIn("VIN6MS3J-flip-1 归入 VIN6MS3J-flip", steps[2])
        self.assertIn("原图组与翻转图组分别计分", card["metric"]["description"])
        for old in ("去掉 `-flip` 后缀", "翻转（`-flip`）配对样本的正确结果相乘",
                    "CircularEval 与 FlipEval 连乘", "CircularEval 与 FlipEval 联合准确率"):
            self.assertNotIn(old, json.dumps(card, ensure_ascii=False))

    def test_libero_rollout_cannot_be_sourced_from_a_training_episode(self):
        path = ROOT / "content/benchmarks/libero/benchmark.json"
        card = project_pilot_card(path.read_bytes(), path.with_name("samples.json").read_bytes())
        record = json.loads((DIRECTORY / "libero.json").read_bytes())
        finding, = record["results"]
        self.assertEqual(finding["status"], "passed")
        observed = finding["observed"]
        training, rollout = observed["training"], observed["rollout"]
        samples = {sample["id"]: sample for sample in card["sampleSet"]["samples"]}
        demo, run = samples[training["sampleId"]], samples[rollout["sampleId"]]
        self.assertTrue(demo["split"].startswith("train"))
        self.assertEqual(demo["raw"]["episode"], training["row"])
        self.assertNotIn("success", demo["raw"])
        self.assertIsNone(observed["aggregateSuccessRate"])

        log, = [claim for claim in observed["claims"] if claim["value"] == "single_evaluation_rollout"]
        repo = record["evidence"][log["source"].split("#")[0]]
        expected_url = f"https://github.com/{repo['repository']}/blob/{repo['revision']}/{repo['filePath']}"

        def supports_reviewed_run(sample):
            return sample["source"] == expected_url and sample["raw"] == rollout["record"]

        self.assertTrue(supports_reviewed_run(run))
        self.assertFalse(supports_reviewed_run(demo))
        self.assertFalse(supports_reviewed_run({**run, "source": demo["source"]}))
        self.assertFalse(supports_reviewed_run({**run, "raw": {**run["raw"], "seed": 8}}))

    def test_six_required_fields_status_and_reason(self):
        original = self.arc["results"][0]
        for key in ("field", "status", "claim", "observed", "evidence", "reason"):
            with self.subTest(missing=key), self.assertRaises(ValidationError):
                CONTRACT.validate({k: v for k, v in original.items() if k != key})
        for changes in ({"extra": 1}, {"status": "verification_failed"}, {"reason": None},
                        {"status": "passed", "reason": "SOURCE_CONFLICT"}, {"evidence": "url"}):
            with self.subTest(changes=changes), self.assertRaises(ValidationError):
                CONTRACT.validate({**original, **changes})

    def test_incomplete_or_misdirected_evidence_is_rejected(self):
        url = next(iter(self.arc["evidence"]))
        source = self.arc["results"][0]["observed"]["claims"][0]["source"]
        checks = [
            (("evidence", url, "revision"), None),
            (("evidence", url, "revision"), "main"),
            (("evidence", url, "revision"), "0" * 40),
            (("results", 0, "observed", "claims", 0, "source"), None),
            (("results", 0, "observed", "claims", 0, "source"), url),
            (("results", 0, "observed", "claims", 0, "source"), source.replace(url, url + ".other")),
            (("results", 0, "observed", "claims", 1, "scope"), None),
            (("results", 0, "observed", "claims", 1, "scope"), "  "),
            (("results", 0, "observed", "unresolvedBecause"), None),
            (("results", 0, "observed", "unresolvedBecause"), " "),
        ]
        for path, value in checks:
            with self.subTest(path=path, value=value):
                record = copy.deepcopy(self.arc)
                parent = record
                for key in path[:-1]:
                    parent = parent[key]
                if value is None:
                    del parent[path[-1]]
                else:
                    parent[path[-1]] = value
                with self.assertRaises(ValueError):
                    validate_manual(record)
