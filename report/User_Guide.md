# User Guide — Security Testing (SAST / DAST) on EShop

**Course:** CS423 / CSC13003 – Software Testing (AI-First 2026)
**Topic:** T09 Security Testing (DAST / SAST) · **Team:** Group05
**SUT:** [EShop](https://github.com/ttbhanh/eshop-sut) (Node + Express + SQLite / React + Vite)
**Scope:** Group A — A01, A05, A06, A10, A09, SSRF (split agreed with the other T09 team on 06/10/2026)
**Version:** Draft 0.1 (skeleton) · Last updated: 2026-10-15

| Student ID | Name | Owns |
| --- | --- | --- |
| 23120017 | Trần Thanh An | Semgrep (SAST) · A05 Injection · A10 |
| 23120046 | Hồ Thùy Hương | OWASP ZAP / Burp (DAST) · A01 Access Control |
| 23120061 | Nguyễn Thị Ánh Ngọc | AI triage (Claude) · A06 · A09 · SSRF · editing |

> **How to fill this skeleton:** Replace each `TODO(owner)` block with your content. Every claim must be reproducible (command, file:line, or screenshot in `report/img/`). Cite original sources (OWASP, CWE, tool docs), not the AI. Delete this note before submission.

---

## 1. Introduction
<!-- Owner: Ngọc (theory) · each member adds 2–3 lines for their tool -->

### 1.1 Why security testing
TODO(Ngọc): One paragraph — goal "find the bug before an attacker does"; cost of false positives.

### 1.2 Security principles
TODO(Ngọc): Short table of the 6 principles from lecture S11.1 — Confidentiality, Integrity, Authentication, Authorization, Availability, Non-repudiation — with one EShop example each.

### 1.3 Testing approaches: SAST · DAST · IAST · SCA
TODO(Ngọc): Comparison table (what it inspects, when it runs, strengths, blind spots). Map our tools: Semgrep = SAST, OWASP ZAP = DAST, `npm audit` / Snyk = SCA, IAST = mentioned only.

### 1.4 Tools covered in this guide
| Tool | Category | Role in this guide | Owner |
| --- | --- | --- | --- |
| Semgrep CE | SAST | Main static scanner, custom rules | An |
| OWASP ZAP | DAST | Baseline / active scan of running EShop | Hương |
| Claude (Anthropic) | AI | Triage SAST/DAST output, draft PoC + fix | Ngọc |

### 1.5 Responsibility line: tester vs developer vs SOC
TODO(Ngọc): Who finds, who fixes, who monitors (learning objective of T09).

---

## 2. Install
<!-- Demo scenario 1 per tool: installation -->

### 2.1 EShop (SUT)
TODO(Hương): Steps to run backend + frontend locally (ports, seed accounts for testing). Reference `eshop-sut/setup_guide.md`.

### 2.2 Semgrep CE
TODO(An): Install method used (pip / Docker / WSL), version, verify command, screenshot.

### 2.3 OWASP ZAP
TODO(Hương): Version, install, proxy/browser setup, screenshot.

### 2.4 AI tool setup
TODO(Ngọc): Claude access used, how scan output is passed in, link to `scripts/` prompt template.

---

## 3. First Test
<!-- Demo scenario 2 per tool: basic features -->

### 3.1 First Semgrep scan
TODO(An): `semgrep --config p/owasp-top-ten` on EShop; finding count by rule; how to read the output.

### 3.2 First ZAP baseline scan
TODO(Hương): Baseline scan on running EShop; alert counts by risk; how to read the report.

### 3.3 First AI triage
TODO(Ngọc): Feed a small set of findings into the prompt template; show classification real / false positive / need more info.

---

## 4. Advanced Usage
<!-- Demo scenario 3 per tool: complex flows on EShop -->

### 4.1 Record & Playback · Data-driven · Checkpoints
TODO(all): How each of the 3 parts is demonstrated (required by course spec):
| Part | Tool / feature | Where in this guide |
| --- | --- | --- |
| Record & Playback | TODO | TODO |
| Data-driven | TODO | TODO |
| Checkpoints | TODO | TODO |

### 4.2 Custom Semgrep rules
TODO(An): Rule file in `scripts/`, what it catches on EShop, before/after.

### 4.3 Advanced ZAP (active scan, fuzzer, scripts)
TODO(Hương)

### 4.4 AI-assisted triage, PoC and fix — audited
TODO(Ngọc): Prompt template, agent comparison (same prompt, different AI), AI fix vs real fix.

### 4.5 Vulnerability walkthroughs (Group A)
Each vulnerability uses the same 7-step audit frame (see `admin/Phan_cong.md`):
1. What it is (1–2 sentences) + violated principle (Confidentiality / Integrity / Authentication / Authorization / Availability / Non-repudiation)
2. Real-world example — CVE from the last 5 years
3. Manual detection (code reading / hand-crafted requests)
4. Tool detection — Semgrep (SAST) / ZAP (DAST) / AI — pair 1 traditional + 1 AI feature
5. Research paper on detecting it (venue CORE/CCF rank ≥ B, last 5 years) — cite in §7
6. PoC on EShop + fix (AI fix vs real fix)
7. Failure modes — which tool missed it / reported it wrongly

**PoC commitment:** At least 2 reproduced findings — SQL Injection + XSS.

#### 4.5.1 A05 Injection — SQLi, XSS
TODO(An)

#### 4.5.2 A01 Broken Access Control — BFLA, BOLA, BOPLA
TODO(Hương)

#### 4.5.3 A10 Mishandling of Exceptional Conditions
TODO(An)

#### 4.5.4 A06 Insecure Design — business flows
TODO(Ngọc): Items #38–#44 in `docs/khao-sat/EShop_Danh_sach_loi_gop_nhom.md` (client-trusted total, coupon checks, admin self-delete, cancel while shipping). Re-verify file:line against `eshop-sut/` before writing.

#### 4.5.5 A09 Security Logging & Alerting Failures
TODO(Ngọc): Item #58 — report-style finding (not directly exploitable on the web UI).

#### 4.5.6 SSRF (A10:2021 → A01:2025)
TODO(Ngọc): Theory only — no SSRF flow found in EShop (item #6); illustrate with a public CVE and explain how SAST/DAST would detect it.

---

## 5. Failure Modes
<!-- REQUIRED by T09 brief: ≥ 3 real ways the tool can mislead users -->
| # | Tool | How it misleads | Evidence on EShop | How to guard against it |
| --- | --- | --- | --- | --- |
| 1 | TODO | TODO | TODO | TODO |
| 2 | TODO | TODO | TODO | TODO |
| 3 | TODO | TODO | TODO | TODO |

---

## 6. Troubleshooting
| Problem | Tool | Cause | Fix |
| --- | --- | --- | --- |
| TODO(all): Real problems hit during setup/scans | | | |

---

## 7. References
TODO(all): IEEE style. Original sources only (OWASP Top 10 2025, OWASP WSTG v4.2, CWE, Semgrep docs, ZAP docs, EShop repo).

### 7.1 Research papers (step 5 of the audit frame)
TODO(all): ≥ 1 paper per vulnerability area — venue CORE/CCF rank ≥ B, published in the last 5 years; note the venue and its rank next to each entry.

### 7.2 CVE examples (step 2 of the audit frame)
TODO(all): CVE ID · product · year · link to cve.org / NVD.

---

## Appendix A — AI Disclosure
TODO(Ngọc): AI tools used for this guide, what they produced, how each output was reviewed. Full declaration: `admin/` AI Usage Declaration.

## Appendix B — Team contribution
TODO(Ngọc): Who wrote which section; link to git log.
