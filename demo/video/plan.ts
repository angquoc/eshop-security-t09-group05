// Scene list for the T09 demo video. SeminarVideo.tsx and scripts/generate-t09demo-audio.ts both read it.
// theory = animated by the agent; demo = a member's own screen recording in public/clips/T09Demo/.
// Demo scenes are inserted between the theory scenes once the chosen clips are in place.
export type TheoryScene = {
  id: string;
  kind: "theory";
  owner: string; // member who approves the narration
  title: string;
  bullets: string[]; // ≤ 4 bullets, ≤ 8 words each
  narration: string; // EN, 15–45 words
};

export type DemoScene = {
  id: string;
  kind: "demo";
  owner: string;
  title: string;
  clip: string; // path inside public/, e.g. "clips/T09Demo/huong_d05_checkpoints.mp4"
  trimStart: number; // seconds
  trimEnd: number; // seconds, ≤ ffprobe duration
  playbackRate?: number; // 2–4 to speed up waiting
  narration: string; // only what the clip shows
};

export type Scene = TheoryScene | DemoScene;

// Multiplies every demo clip's playbackRate (student request 23/10: demo 1.5× faster).
export const demoSpeedup = 1.5;

export const plan: Scene[] = [
  // ---------- 1. Opening (Ngọc: demo/recording-script-round2.md §4.3 (t00), User_Guide §1) ----------
  {
    id: "t00_intro",
    kind: "theory",
    owner: "Ngọc",
    title: "Security Testing on EShop",
    bullets: [
      "Find the bug before an attacker does",
      "SUT: EShop, Node + React web shop",
      "Tools: Semgrep, OWASP ZAP, Claude",
    ],
    narration:
      "Security testing is non-functional testing that uncovers vulnerabilities, threats and risks in an application. Its goal is simple: find the bug before an attacker does. Our system under test is EShop, a Node and React web shop.",
  },
  {
    id: "t01_principles_1",
    kind: "theory",
    owner: "Ngọc",
    title: "Six security principles (1/2)",
    bullets: [
      "Confidentiality: orders readable without login",
      "Integrity: checkout trusts the client's total",
      "Authentication: JWT key hardcoded in code",
    ],
    narration:
      "The lecture lists six security principles, and EShop breaks every one. Confidentiality: any order can be read without logging in. Integrity: checkout trusts the total sent by the client. Authentication: the signing key is hardcoded, so anyone with the code can forge a login.",
  },
  {
    id: "t01_principles_2",
    kind: "theory",
    owner: "Ngọc",
    title: "Six security principles (2/2)",
    bullets: [
      "Authorization: admin routes skip the role check",
      "Availability: two wrong passwords lock accounts",
      "Non-repudiation: no security events logged",
    ],
    narration:
      "Authorization: admin routes never check the user's role. Availability: two wrong passwords lock an account for three minutes, so anyone who knows an email can lock that user out. Non-repudiation: the application logs no security events.",
  },
  {
    id: "t02_approaches",
    kind: "theory",
    owner: "Ngọc",
    title: "SAST, DAST, IAST, SCA and AI",
    bullets: [
      "SAST reads code at rest: Semgrep",
      "DAST attacks the running app: ZAP",
      "IAST combines both; SCA checks dependencies",
      "AI triages and suggests fixes: Claude",
    ],
    narration:
      "SAST reads source code at rest; we use Semgrep. DAST attacks the running application; we use OWASP ZAP. IAST combines both, and SCA checks third-party dependencies. AI helps triage findings and suggest fixes, but every claim is checked by a real run.",
  },

  // ---------- 2. Semgrep / SAST (An: User_Guide §2.2, §3.1, §4.2, §4.5.1, §4.5.3) ----------
  {
    id: "t10_semgrep",
    kind: "theory",
    owner: "An",
    title: "Semgrep: rules over source code",
    bullets: [
      "Parses code, never runs the app",
      "Matches code against YAML rules",
      "Pinned Docker image: Semgrep 1.180.0",
    ],
    narration:
      "Semgrep is a static analysis scanner. It parses the source code and matches it against rules, without running the application. We used the official Docker image, pinned to one version, so every member gets comparable results.",
  },
  {
    id: "t11_injection",
    kind: "theory",
    owner: "An",
    title: "A05 Injection and A10 error handling",
    bullets: [
      "Injection: input parsed as code",
      "SQLi: search SQL built by interpolation",
      "XSS: user text rendered as raw HTML",
      "A10: raw database errors reach the client",
    ],
    narration:
      "Injection means untrusted input is parsed as code. EShop builds its product search SQL by string interpolation, and renders some user text as raw HTML. Error handling is weak too: raw database errors are sent back to the client.",
  },
  {
    id: "t12_ruleset_gap",
    kind: "theory",
    owner: "An",
    title: "A ruleset's name is not its coverage",
    bullets: [
      "OWASP ruleset: 0 of 7 in-scope bugs",
      "Custom rules target EShop's own sinks",
      "Pattern match beats a plain grep",
    ],
    narration:
      "The OWASP Top Ten ruleset reported none of our seven injection and error-handling bugs. So we wrote custom rules for EShop's own sinks. Unlike a plain grep, a Semgrep pattern can tell a safe constant from attacker-controlled data.",
  },

  // An's clips (recorded on An's machine, 1280x720; no fix shown in a07/a08).
  {
    id: "a_a01_install",
    kind: "demo",
    owner: "An",
    title: "Install: Semgrep",
    clip: "clips/T09Demo/an_a01_install.mp4",
    trimStart: 0,
    trimEnd: 10.3,
    narration: "Semgrep is installed, and the version check prints one point one eighty-two point one.",
  },
  {
    id: "a_a02_owasp",
    kind: "demo",
    owner: "An",
    title: "Basic: OWASP Top Ten ruleset",
    clip: "clips/T09Demo/an_a02_scan_owasp.mp4",
    trimStart: 0,
    trimEnd: 15.9,
    narration:
      "A basic scan with the OWASP Top Ten ruleset runs seventy-five rules on fifty files and reports only three findings, all a hardcoded JWT secret. No SQL injection, no XSS.",
  },
  {
    id: "a_a03_custom",
    kind: "demo",
    owner: "An",
    title: "Complex: custom EShop rules",
    clip: "clips/T09Demo/an_a03_more_rules.mp4",
    trimStart: 0,
    trimEnd: 25,
    playbackRate: 1.5,
    narration:
      "With the team's three custom rules, Semgrep reports twenty findings: the SQL injection in the product search, the dangerously-set-inner-HTML sinks, and leaked error messages.",
  },
  {
    id: "a_a04_replay",
    kind: "demo",
    owner: "An",
    title: "Record & Playback: saved rule file",
    clip: "clips/T09Demo/an_a04_replay.mp4",
    trimStart: 0,
    trimEnd: 17.9,
    playbackRate: 1.5,
    narration:
      "Record and playback for SAST: the rules are saved in a file, so running the same command again gives the same twenty findings.",
  },
  {
    id: "a_a05_test",
    kind: "demo",
    owner: "An",
    title: "Data-driven: semgrep --test",
    clip: "clips/T09Demo/an_a05_rule_test.mp4",
    trimStart: 0,
    trimEnd: 28.2,
    playbackRate: 2.2,
    narration:
      "Data-driven: semgrep test runs the rules against labelled sample files. Both test files pass, two of two and one of one.",
  },
  {
    id: "a_a06_gate",
    kind: "demo",
    owner: "An",
    title: "Checkpoint: --error exit code",
    clip: "clips/T09Demo/an_a06_error_gate.mp4",
    trimStart: 0,
    trimEnd: 15.9,
    narration:
      "Checkpoint: with the error flag, Semgrep reports sixteen findings in the backend and exits with code one, so a CI pipeline can block the build.",
  },
  {
    id: "a_a07_sqli",
    kind: "demo",
    owner: "An",
    title: "PoC: SQL injection",
    clip: "clips/T09Demo/an_a07_poc_sqli.mp4",
    trimStart: 0,
    trimEnd: 14.5,
    narration:
      "Proof of concept: An's script runs the injection cases against the live EShop. All five checkpoints pass, and one of them returns the admin's plaintext password.",
  },
  {
    id: "a_a08_xss",
    kind: "demo",
    owner: "An",
    title: "PoC: stored XSS through the user name",
    clip: "clips/T09Demo/an_a08_poc_xss.mp4",
    trimStart: 0,
    trimEnd: 43.8,
    playbackRate: 3,
    narration:
      "Stored XSS: a user registers with an HTML name. After logging in, the header renders the name as raw HTML, and the injected script runs.",
  },

  // ---------- 3. ZAP / DAST (Hương: User_Guide §3.2, §4.3, §4.5.2) ----------
  {
    id: "t20_a01",
    kind: "theory",
    owner: "Hương",
    title: "A01 Broken Access Control",
    bullets: [
      "BFLA: user token calls admin APIs",
      "BOLA: read any order by its id",
      "BOPLA: set your own role, see passwords",
    ],
    narration:
      "Broken access control lets a caller do what their identity should not allow. Function level: a normal user calls admin APIs. Object level: anyone reads any order by its id. Property level: a user sets their own role, and the API returns passwords.",
  },
  {
    id: "t21_baseline_gap",
    kind: "theory",
    owner: "Hương",
    title: "Why a baseline scan misses A01",
    bullets: [
      "Never logs in: one identity only",
      "No API spec: spider misses routes",
      "Passive rules cannot judge permissions",
    ],
    narration:
      "A ZAP baseline scan spiders the site and only inspects the responses. It never logs in, has no API specification, and cannot compare what two different users may do. So it finds none of the access-control bugs.",
  },
  // Hương's clips (recorded on local EShop, 1280x720). d01-2 is skipped: it shows only container start-up logs.
  {
    id: "h_d01_install",
    kind: "demo",
    owner: "Hương",
    title: "Install: ZAP Docker image + ZAP Desktop",
    clip: "clips/T09Demo/huong_d01_install-3.mp4",
    trimStart: 0,
    trimEnd: 34.5,
    playbackRate: 3,
    narration:
      "We install ZAP from its official Docker image, and also start ZAP Desktop, which records every request sent through its proxy.",
  },
  {
    id: "h_d02_baseline",
    kind: "demo",
    owner: "Hương",
    title: "Basic: baseline scan of the API",
    clip: "clips/T09Demo/huong_d02_baseline.mp4",
    trimStart: 30,
    trimEnd: 134.5,
    playbackRate: 5,
    narration:
      "A baseline scan of the API ends with header warnings only. The report lists no high alert, and not one alert says a normal user can call an admin API: a false sense of safety.",
  },
  {
    id: "h_d03_manual",
    kind: "demo",
    owner: "Hương",
    title: "Manual check with curl",
    clip: "clips/T09Demo/huong_d03_manual.mp4",
    trimStart: 0,
    trimEnd: 26.3,
    playbackRate: 2,
    narration:
      "By hand: with the test user's token, the admin users API answers two hundred instead of four oh three.",
  },
  {
    id: "t22_automation",
    kind: "theory",
    owner: "Hương",
    title: "ZAP Automation Framework",
    bullets: [
      "Record & Playback: replay recorded requests",
      "Checkpoints: the secure status code",
      "Data-driven: one request per CSV row",
      "Custom passive rule in JavaScript",
    ],
    narration:
      "The answer is identity-aware testing with ZAP's Automation Framework. A requestor job replays recorded requests. Each request states the status code a secure server must return, so every mismatch is a finding. A CSV file drives the order checks.",
  },
  {
    id: "h_d04_record",
    kind: "demo",
    owner: "Hương",
    title: "Record & Playback in ZAP Desktop",
    clip: "clips/T09Demo/huong_d04_record_replay.mp4",
    trimStart: 0,
    trimEnd: 78,
    playbackRate: 5,
    narration:
      "Record and playback: ZAP Desktop records every request of the admin panel in its History, and any recorded request can be replayed from the Manual Request Editor.",
  },
  {
    id: "h_d05_checkpoints",
    kind: "demo",
    owner: "Hương",
    title: "Checkpoints: A01 plan before the fix",
    clip: "clips/T09Demo/huong_d05_checkpoints-2.mp4",
    trimStart: 5,
    trimEnd: 68.5,
    playbackRate: 4,
    narration:
      "The automation plan states the secure status code for each request. Every warning is a failed checkpoint: EShop answered two hundred, and the test user became admin.",
  },
  {
    id: "h_d06_data_driven",
    kind: "demo",
    owner: "Hương",
    title: "Data-driven: order checks from a CSV",
    clip: "clips/T09Demo/huong_d06_data_driven-1.mp4",
    trimStart: 0,
    trimEnd: 37.5,
    playbackRate: 2.5,
    narration:
      "Data-driven: the order checks come from a CSV file. The admin's orders are readable by the test user: ten rows, four checkpoint mismatches.",
  },
  {
    id: "h_d06_fuzzer",
    kind: "demo",
    owner: "Hương",
    title: "Data-driven: ZAP Fuzzer on order ids",
    clip: "clips/T09Demo/huong_d06_data_driven-fuzzer.mp4",
    trimStart: 40,
    trimEnd: 146.5,
    playbackRate: 8,
    narration:
      "The ZAP Fuzzer enumerates order ids one to ten: ids one to three return two hundred, four to ten return four oh four.",
  },
  {
    id: "h_d07_rule",
    kind: "demo",
    owner: "Hương",
    title: "Custom passive rule: password in response",
    clip: "clips/T09Demo/huong_d07_custom_rule.mp4",
    trimStart: 6,
    trimEnd: 40,
    playbackRate: 3,
    narration:
      "A custom passive rule flags JSON responses that contain a password field, and raises a high alert on EShop.",
  },
  {
    id: "h_d08_patch",
    kind: "demo",
    owner: "Hương",
    title: "The fix",
    clip: "clips/T09Demo/huong_d08_fix_after-1.mp4",
    trimStart: 3,
    trimEnd: 45,
    playbackRate: 4.5,
    narration:
      "The fix adds role and owner checks, rejects a role field in profile updates, and stops returning passwords.",
  },
  {
    id: "h_d08_after",
    kind: "demo",
    owner: "Hương",
    title: "Same plan after the fix",
    clip: "clips/T09Demo/huong_d08_fix_after-3.mp4",
    trimStart: 3,
    trimEnd: 40.8,
    playbackRate: 4,
    narration:
      "After the patch, the same plan succeeds: zero mismatches, and the test user stays a user.",
  },

  // ---------- 4. AI / Claude (Ngọc: demo/recording-script-round2.md §4.3 (t30), User_Guide §4.4) ----------
  {
    id: "t30_ai_template",
    kind: "theory",
    owner: "Ngọc",
    title: "One prompt template for every tool",
    bullets: [
      "Input: Semgrep JSON or ZAP JSON",
      "Label: real, false positive, need info",
      "Every reason must quote the code",
    ],
    narration:
      "Our AI part reuses one prompt template for both SAST and DAST output. For each finding, the model answers real, false positive or need more info, and its reason must quote the code.",
  },
  // Ngọc's clips (2022x1080; descriptions in demo/recording-script-round2.md §4.3).
  {
    id: "n_n01_template",
    kind: "demo",
    owner: "Ngọc",
    title: "The shared AI prompt template",
    clip: "clips/T09Demo/ngoc_n01_template.mp4",
    trimStart: 0,
    trimEnd: 46.7,
    playbackRate: 3,
    narration:
      "The template in the repository holds four prompts: triage, proof of concept, fix, and business-logic review, plus rules such as never pasting secrets into the AI.",
  },
  {
    id: "n_n02_triage",
    kind: "demo",
    owner: "Ngọc",
    title: "Prompt A: Claude triages 13 Semgrep findings",
    clip: "clips/T09Demo/ngoc_n02_triage.mp4",
    trimStart: 0,
    trimEnd: 118.5,
    playbackRate: 6,
    narration:
      "A helper script merges thirteen Semgrep findings with the real code. In a fresh Claude session, Prompt A labels each one: the SQL injection is real, the CSRF and token-null findings are false positives.",
  },
  {
    id: "t31_ai_compare",
    kind: "theory",
    owner: "Ngọc",
    title: "Six AI setups, scored against references",
    bullets: [
      "Reference labels based on NIST SP 500-297",
      "No opposite conclusion on 11 findings",
      "Gaps: missing code, overconfidence, wrong codes",
    ],
    narration:
      "Before scoring the AI, we built reference labels based on NIST SP 500-297. Across six setups with Claude, ChatGPT and Gemini, no run reached the opposite conclusion. They differed where code was missing, wording was overconfident, or OWASP codes were wrong.",
  },
  {
    id: "n_n03_compare",
    kind: "demo",
    owner: "Ngọc",
    title: "Six AI setups vs reference labels",
    clip: "clips/T09Demo/ngoc_n03_compare.mp4",
    trimStart: 0,
    trimEnd: 38.1,
    playbackRate: 3,
    narration:
      "In the comparison table, Claude matches eleven of eleven, the other setups ten of eleven, and no run reaches the opposite conclusion.",
  },
  {
    id: "n_n04_fix",
    kind: "demo",
    owner: "Ngọc",
    title: "Prompt C: AI fix vs real fix (SQLi)",
    clip: "clips/T09Demo/ngoc_n04_ai_fix.mp4",
    trimStart: 0,
    trimEnd: 42.8,
    playbackRate: 2.3,
    narration:
      "AI fix versus real fix for the SQL injection. Claude binds the search term as a parameter and stops leaking the database error, the same direction as An's real fix. The real fix also logs the error on the server.",
  },
  {
    id: "n_n05_zap",
    kind: "demo",
    owner: "Ngọc",
    title: "Same Prompt A on ZAP alerts",
    clip: "clips/T09Demo/ngoc_n05_zap_input.mp4",
    trimStart: 0,
    trimEnd: 64.9,
    playbackRate: 3.6,
    narration:
      "The same Prompt A, fed with Hương's ZAP alerts: Claude marks the CORS wildcard, the X-Powered-By header and the missing content-type header as real, and asks for more information on the password alert.",
  },
  {
    id: "t32_ai_logic",
    kind: "theory",
    owner: "Ngọc",
    title: "AI on business logic",
    bullets: [
      "Input: coupon requirement plus code",
      "Four coupon-rule violations in ~40 s",
      "Missed by Semgrep and ZAP baseline",
      "Confirmed with real requests",
    ],
    narration:
      "Given the coupon requirement and the code, Claude found four coupon-rule violations in about forty seconds. Semgrep and the ZAP baseline missed all of them, and we confirmed each one with real requests.",
  },

  // ---------- 5. Summary (all: User_Guide §5) ----------
  {
    id: "t40_failure_modes",
    kind: "theory",
    owner: "All",
    title: "How the tools mislead",
    bullets: [
      "Semgrep: ruleset name is not coverage",
      "ZAP: clean baseline is false safety",
      "AI: only as good as its input",
      "All: silent on business logic",
    ],
    narration:
      "Every tool misled us somewhere. A ruleset's name says nothing about its coverage. A clean baseline scan is a false sense of safety. AI is only as good as the code it is given. And no scanner checks business logic.",
  },
  {
    id: "t41_outro",
    kind: "theory",
    owner: "All",
    title: "Pair every tool with a real run",
    bullets: [
      "SAST, DAST and AI find different bugs",
      "Confirm each finding with a PoC",
      "Group05 · T09 Security Testing",
    ],
    narration:
      "SAST, DAST and AI each found bugs the others missed. Use them together, and confirm every finding with a real run before you report it. Thank you for watching.",
  },
];
