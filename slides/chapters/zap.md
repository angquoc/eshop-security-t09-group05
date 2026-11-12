---
marp: true
theme: default
paginate: true
backgroundColor: "#ffffff"
color: "#000000"
style: |
  section { font-size: 28px; }
  h1, h2 { color: #000000; }
  table { font-size: 22px; }
  pre { font-size: 18px; }
---

<!--
Chapter 3 of the final deck: OWASP ZAP (DAST). Area owner: Hương. Drafted by Ngọc on 12/11/2026 from Hương's material (decision 12/11: Ngọc writes the tool chapters so slides are not blocked; Hương reviews).
Template: slides/Khung_deck.md §3 (7 parts). Every number points to report/User_Guide.md or a file in scripts/zap/ / admin/weekly/ (see each slide's note).
★ = slide used in the 15-minute class path.
Vietnamese version: zap_vi.md.
-->

## ★ OWASP ZAP (DAST): What it is and when to use it

ZAP sits **between a client and the running app** as an HTTP proxy: It finds URLs, inspects responses and replays or changes requests. It never reads source code.

| Use it for | It cannot see |
| --- | --- |
| Real responses: headers, cookies, CORS, error pages | Routes it never reaches (no login, no API spec) |
| Replaying requests with different identities (user, admin, none) | Authorization, unless you give it a second identity and the expected answer |
| Regression tests on the running app | Anything when the app is not running |

On EShop: The baseline scan found **0** of the 5 access-control bugs; an Automation Framework plan with checkpoints found **all 5**.

<!-- Source: User_Guide §1.3, §2.3, §3.2, §4.3, §4.5.2 -->

---

## ZAP: Four ideas you need first

1. **Spider:** Discovers URLs by following links. A React single-page app also needs the **AJAX spider** (`-j`).
2. **Passive vs active scan:** Passive only inspects responses (safe anywhere); active sends attack payloads.
3. **Alert:** Rule id, risk (High, Medium, Low, Informational), CWE, affected URLs, **evidence**. Always open the evidence.
4. **Automation Framework plan:** A YAML file of jobs (requests, scripts, reports) that ZAP runs headless: The repeatable form of a manual test.

<!-- Source: User_Guide §2.3, §3.2, §4.3 -->

---

## ZAP, step 1: Install (Docker)

```bash
docker pull ghcr.io/zaproxy/zaproxy:stable                            # ~1.5 GB
docker run --rm ghcr.io/zaproxy/zaproxy:stable zap.sh -cmd -version   # -> 2.17.0
```

- The image already has the add-ons used later: Automation Framework, Requester, Fuzzer, Graal.js scripting.
- `--network host` lets the container reach EShop on `localhost`. With Docker Desktop on Windows or macOS, use `host.docker.internal` if `localhost` is not reachable.
- Reports go to a mounted folder: `-v "$PWD":/zap/wrk:rw`.
- **For the live demo:** The desktop app (Java 17+), *Quick Start → Manual Explore*: Every request appears in the **History** tab.

<!-- Source: User_Guide §2.3 -->

---

## ZAP, step 2: First baseline scan

A **baseline scan** = spider + passive scan. It sends no attacks and does not log in; about one minute.

```bash
# Web shop (React single-page app, so also the AJAX spider: -j)
docker run --rm --network host -v "$PWD":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t http://localhost:5173 -j -I \
  -r zap_baseline_web.html -J zap_baseline_web.json -w zap_baseline_web.md
# Backend API
docker run --rm --network host -v "$PWD":/zap/wrk:rw ghcr.io/zaproxy/zaproxy:stable \
  zap-baseline.py -t http://localhost:3000/api/products -I \
  -r zap_baseline_api.html -J zap_baseline_api.json -w zap_baseline_api.md
```

`-I`: Exit code 0 when there are only warnings. `-r` / `-J` / `-w`: HTML, JSON, Markdown reports.

<!-- Source: User_Guide §3.2; the API target is /api/products because the backend has no route at / (§6) -->

---

## ZAP, first scan: Read the report

| Target | URLs found | WARN | FAIL | PASS | Highest risk |
| --- | --- | --- | --- | --- | --- |
| Web `:5173` | 45 | 9 | 0 | 58 | Medium: CSP not set, anti-clickjacking header missing |
| API `:3000` | 6 | 6 | 0 | 61 | Medium: CORS `*`, CSP |

- **True positives** (checked with `curl -I`): `Access-Control-Allow-Origin: *`, `X-Powered-By: Express`, missing security headers.
- **False positives (3 of 16):** A `?token=` in Vite's hot-reload WebSocket; "suspicious comments" and "timestamps" inside `node_modules`.
- **Missed: all 5 access-control bugs.** The API spider reached only `/`, `/api`, `/api/products`.

<!-- Source: User_Guide §3.2 (run 16/10/2026, ZAP 2.17.0); triage admin/weekly/W04/23120046/zap_triage.md; screenshots report/img/zap/ -->

---

## ZAP, advanced 1: Checkpoints with the Automation Framework

One command (EShop backend running on `:3000`):

```bash
scripts/zap/run_a01.sh
```

Each request states the answer a **secure** server must give:

```yaml
- name: STT1 admin users list with user token
  url: http://localhost:3000/api/admin/users
  method: GET
  headers: ["Authorization:Bearer ${USER_TOKEN}"]
  responseCode: 403        # checkpoint: a normal user must be refused
```

When EShop answers wrongly, ZAP prints: `Difference in response code values ... Expected : 403 Received : 200`.

<!-- Source: User_Guide §4.3; scripts/zap/a01_access_control.yaml; scripts/zap/out/before/zap_a01_run.txt -->

---

## ZAP, advanced 2: A custom rule and the run before and after the fix

- `scripts/zap/password_in_response.js`: A passive rule (Graal.js) that raises a **High** alert when a JSON response contains `"password"`.
- `run_a01.sh` reseeds the database, logs in as `admin` and `test`, places the test orders, runs ZAP, prints a summary, reseeds again.

| Check (identity) | Secure answer | Before | After `fix_a01.patch` |
| --- | --- | --- | --- |
| Admin user and order lists (user token) | 403 | **200** | 403 |
| Create product (no token) | 401 | **200** | 401 |
| Someone else's order (no token / user token) | 401 / 404 | **200 / 200** | 401 / 404 |
| Set own `role` to admin (user token) | 400 | **200** | 400 |
| `GET /api/users/me` | no `password` | **High alert** | no alert |

<!-- Source: User_Guide §4.3, §4.5.2 step 6; scripts/zap/out/before/, out/after/ -->

---

## ZAP: Record & Playback, Data-driven, Checkpoints

| Part | How we do it with ZAP | File |
| --- | --- | --- |
| Record & Playback | The `requestor` job replays 7 recorded access-control requests | `scripts/zap/a01_access_control.yaml` |
| Data-driven | A second job is generated from a CSV: one `GET /api/orders/{id}` per row, expected code from the row | `scripts/zap/a01_bola_orders.csv` |
| Checkpoints | `responseCode` per request; a mismatch is a finding. Positive controls: `GET /api/users/me` → 200, the test user's own orders → 200 | Same plan |

<!-- Source: User_Guide §4.1, §4.3 -->

---

## ZAP, data-driven: One request template × rows of a CSV

```text
order_id,placed_by,expected_code
1,admin,404      # someone else's order -> must look like it does not exist
2,test,200       # own order -> positive control, proves the token works
7,none,404       # never created
```

| Rows (10) | Expected | Before fix | After fix |
| --- | --- | --- | --- |
| Admin's orders 1, 3, 4, 6 | 404 | **200 ×4** | 404 |
| Test user's orders 2, 5 | 200 | 200 | 200 |
| Missing ids 7–10 | 404 | 404 | 404 |
| **Summary** | | `10 rows, 4 checkpoint mismatches` | `10 rows, 0 checkpoint mismatches` |

Add a case = add a line to the CSV; the plan does not change.

<!-- In ZAP Desktop the Fuzzer shows the same 200/404 pattern, but has no expected-code checkpoint and cannot run headless. Source: User_Guide §4.3 (CSV excerpt with comments as printed there); scripts/zap/out/before/zap_a01_run.txt, out/after/zap_a01_run.txt -->

---

## When ZAP misleads (1): A clean baseline scan

| Step | On EShop |
| --- | --- |
| **ZAP says** | Baseline: 0 access-control alerts |
| **Reality** | All 5 access-control bugs were exploitable. The spider never reached the admin, order or profile routes, and a passive scan cannot compare what different users may do |
| **Guard** | Authenticated checkpoints with a second identity (`run_a01.sh`); never read "no alerts" as "secure" |

<!-- Source: User_Guide §3.2, §4.5.2 step 7, §5 row 6 -->

---

## When ZAP misleads (2): A checkpoint plan that tests nothing

| Step | On EShop |
| --- | --- |
| **ZAP says** | First run: Every authenticated request got 403, so the admin check "passed" |
| **Reality** | ZAP does not expand `${VAR}` inside `headers:`; it sent the literal text `${USER_TOKEN}` |
| **Guard** | Fill the values into a temporary copy of the plan (`run_a01.sh` does this); a positive control (valid token → 200) must pass in the same run |
| **Also** | Checkpoints compare status codes only: A 403 that still performs the write would pass, so the `role` change is also read back. The password rule only matches the key `"password"` |

<!-- Source: User_Guide §4.3 (warning box), §4.5.2 step 7, §6 -->

---

## Video: OWASP ZAP on EShop

Summary: <!-- TODO video link --> 2–3 lines after the video is edited.

Link: <!-- TODO video link -->

| Time | Part | Content |
| --- | --- | --- |
| <!-- TODO --> | Concepts | Spider, passive and active scan, alert, Automation Framework |
| <!-- TODO --> | Setup | Docker image, version check, desktop app |
| <!-- TODO --> | Simple demo | Baseline scan and how to read the report |
| <!-- TODO --> | Complex demo | Checkpoints before and after the fix |
| <!-- TODO --> | Data-driven | Orders from a CSV, Fuzzer |
| <!-- TODO --> | When ZAP fails | Clean baseline, plan that tests nothing |

<!-- Link and timestamps filled on CN 15/11 after the videos are on YouTube (slides/Khung_deck.md §4) -->
