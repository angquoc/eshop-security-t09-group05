"""Build the AI-triage input from Semgrep JSON output (used for Prompt A and the brocards skill).

- Merges several `semgrep --json` result files (one per ruleset) and drops duplicates (same rule + same location).
- Semgrep CE without login writes "requires login" instead of the code snippet, so the real code (with line
  numbers) is copied from the source tree around each reported line.
- Writes one Markdown file with findings F1..Fn, sorted by file and line. No human labels are included.

Run from the repo root (EShop source in eshop-sut/):
  python scripts/ai_triage/build_semgrep_input.py admin/weekly/W05/23120061/semgrep_*.json \
      --out scripts/ai_triage/semgrep_13_findings_input.md
"""
import argparse
import glob
import json
import os

HEADER = [
    "# Input: {n} Semgrep findings on EShop (for AI triage)",
    "",
    "Source: Semgrep 1.180.0 (Docker, not logged in), 13 registry rulesets, run 22/10/2026 on `eshop-sut/backend`, "
    "`eshop-sut/frontend-web`, `eshop-sut/frontend-admin`. Duplicates (same rule + same location) merged; the rulesets "
    "that reported each finding are listed.",
    "Semgrep's JSON gave `\"requires login\"` instead of the code snippet, so the code below was copied from the "
    "EShop source with real line numbers (context around the reported lines).",
    "",
]


def code_lines(src, path, first, last):
    if path not in src:
        src[path] = open(path, encoding="utf-8").read().split("\n")
    lines = src[path]
    first, last = max(1, first), min(len(lines), last)
    return [f"{i:>4} | {lines[i - 1]}" for i in range(first, last + 1)]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("json_files", nargs="+", help="semgrep_<ruleset>.json files (globs allowed)")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()

    files = sorted(f for pattern in a.json_files for f in glob.glob(pattern))
    findings = {}
    for f in files:
        ruleset = os.path.basename(f)[len("semgrep_"):-len(".json")]
        for r in json.load(open(f, encoding="utf-8"))["results"]:
            key = (r["path"], r["start"]["line"], r["end"]["line"], r["check_id"])
            findings.setdefault(key, {"r": r, "rulesets": []})["rulesets"].append(ruleset)

    out, src = [], {}
    for n, (key, v) in enumerate(sorted(findings.items(), key=lambda x: x[0][:3]), 1):
        path, first, last, check_id = key
        r = v["r"]
        where = f"{path.replace('eshop-sut/', '')}:{first}" + (f"–{last}" if last != first else "")
        out += [
            f"## F{n}", "",
            f"- **Rule:** `{check_id}`",
            f"- **Rulesets:** {', '.join(v['rulesets'])}",
            f"- **Severity:** {r['extra']['severity']}",
            f"- **Location:** `{where}`",
            f"- **Message:** {' '.join(r['extra']['message'].split())}",
            "", "```js",
        ]
        if last - first <= 8:
            out += code_lines(src, path, first - 3, last + 3)
        else:  # long span: show its start and its end
            out += code_lines(src, path, first - 2, first + 3) + ["     | ..."] + code_lines(src, path, last - 2, last)
        out += ["```", ""]

    header = [line.format(n=len(findings)) for line in HEADER]
    open(a.out, "w", encoding="utf-8").write("\n".join(header + out))
    print(f"Wrote {a.out}: {len(findings)} findings from {len(files)} files")


if __name__ == "__main__":
    main()
