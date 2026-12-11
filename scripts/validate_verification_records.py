"""Offline format check for reviewed records. Does not fetch sources or decide conflicts."""
import json
from pathlib import Path
import re

from jsonschema import Draft202012Validator, ValidationError

ROOT = Path(__file__).resolve().parents[1]
DIRECTORY = ROOT / "scripts/verification/verification-results"
CONTRACT = Draft202012Validator(json.loads((DIRECTORY.parent / "verification-result.schema.json").read_bytes()))


def require(condition, location):
    if not condition:
        raise ValueError(location)


def text(value):
    return isinstance(value, str) and bool(value.strip())


def validate_manual(record):
    require(isinstance(record, dict) and record.get("method") == "manual_source_review", "method")
    require(text(record.get("benchmarkId")), "benchmarkId")
    sources = record.get("evidence")
    require(isinstance(sources, dict) and sources, "evidence")
    for url, identity in sources.items():
        require(isinstance(identity, dict), url)
        revision = identity.get("revision")
        require(text(revision) and re.fullmatch(r"[0-9a-f]{40}", revision), f"{url}: revision")
        digest = identity.get("sha256")
        require(text(digest) and re.fullmatch(r"[0-9a-f]{64}", digest), f"{url}: sha256")
        repo, path = identity.get("repository"), identity.get("filePath")
        require(text(repo) and text(path), f"{url}: repository/filePath")
        urls = {
            "github": f"https://raw.githubusercontent.com/{repo}/{revision}/{path}",
            "huggingface": f"https://huggingface.co/datasets/{repo}/resolve/{revision}/{path}",
        }
        require(url == urls.get(identity.get("provider")), f"{url}: fixed source URL")

    results = record.get("results")
    require(isinstance(results, list) and results, "results")
    for result in results:
        CONTRACT.validate(result)
        field = result["field"]
        refs = result["evidence"]
        require(refs and all(ref in sources for ref in refs), f"{field}: evidence")
        observed = result["observed"]
        require(isinstance(observed, dict), f"{field}: observed")
        claims = observed.get("claims")
        require(isinstance(claims, list) and claims, f"{field}: claims")
        for i, claim in enumerate(claims):
            loc = f"{field}.claims[{i}]"
            require(isinstance(claim, dict) and claim.get("value") is not None, loc + ".value")
            require(text(claim.get("scope")), loc + ".scope")
            require(text(claim.get("quote")), loc + ".quote")
            source = claim.get("source")
            require(text(source), loc + ".source")
            url, _, fragment = source.partition("#")
            lines = re.fullmatch(r"L([1-9][0-9]*)(?:-L([1-9][0-9]*))?", fragment)
            require(url in refs and lines and int(lines[2] or lines[1]) >= int(lines[1]), loc + ".source")
        if result["status"] == "conflicted":
            require(len(claims) >= 2, f"{field}: conflicted needs multiple claims")
            require(text(observed.get("unresolvedBecause")), f"{field}: unresolvedBecause")


if __name__ == "__main__":
    for file in sorted(DIRECTORY.glob("*.json")):
        try:
            validate_manual(json.loads(file.read_bytes()))
        except (ValueError, ValidationError) as exc:
            raise SystemExit(f"{file}: {exc}") from exc
        print(file.name)
