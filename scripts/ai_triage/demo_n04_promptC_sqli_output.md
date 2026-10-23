# Demo clip n04: Prompt C (fix draft) for the SQL injection, AI fix vs real fix

| Field | Value |
| --- | --- |
| Date | 23/10/2026, recorded as `ngoc_n04_ai_fix.mp4` |
| Run by | Nguyễn Thị Ánh Ngọc (23120061), screen-recorded for the demo video |
| Plan | Claude Max (trả phí) |
| Agent / model | Claude Code in VS Code; model shown: **Claude Opus 4.8**, effort High |
| Prompt | `scripts/ai_triage/promptC_sqli_filled.txt` |
| Isolation | **Not isolated.** The answer uses project context that is not in the prompt: It links `eshop-sut/backend/server.js#L144`, calls the error leak "finding #59" (the group list number), describes the checkpoints of `scripts/poc_injection.py`, says it checked every other query, and asks whether to leave the code to An. So Claude read the workspace and project notes. This run is a realistic "AI assistant with repo access" run, not a blind one, and is not used in the agent scoring. |

## AI fix vs real fix (real fix: `scripts/poc_fix_comparison.md` §3.1, by An)

| Aspect | Real fix (An) | AI fix (this run) |
| --- | --- | --- |
| Parameterised query | `LIKE '%' \|\| ? \|\| '%'`, binds the raw value | `LIKE ?`, binds `` `%${searchQuery}%` ``; also correct (An lists it as a valid form) |
| SQL error leak (#59) | Fixed: generic message | Fixed: `{"error": "Database error"}`; likely helped by the repo context (it names #59) |
| Server-side logging | `console.error(...)` keeps the error for operators | **None**: the error is dropped silently, which is the A09 gap again |
| How it was tested | By hand on `database.sqlite`: payloads return 0 rows | Proposes re-running `poc_injection.py` and predicts SQLi-1/2/3 flip from PASS to FAIL; not run |

**Verdict:** Same root-cause fix as the real one. Difference worth noting: The AI fix removes the leak but logs nothing on the server; the real fix keeps a server log. The AI's test prediction still has to be run before it counts.

## Raw answer (verbatim)

Here is the fix proposal for the SQL injection at [server.js:144](eshop-sut/backend/server.js#L144).

## 1. The changed code (diff)

```diff
 app.get("/api/products", (req, res) => {
   const searchQuery = req.query.search;
   if (searchQuery) {
-    const query = `SELECT * FROM products WHERE name LIKE '%${searchQuery}%'`;
-    db.all(query, [], (err, rows) => {
+    const query = "SELECT * FROM products WHERE name LIKE ?";
+    db.all(query, [`%${searchQuery}%`], (err, rows) => {
       if (err)
-        return res
-          .status(500)
-          .send(`<h1>Database Error</h1><p>${err.message}</p>`);
+        return res.status(500).json({ error: "Database error" });
       res.json(rows);
     });
```

Two changes in the same sink:
- The user input is bound as a parameter (`?`) instead of concatenated into the SQL text.
- The error branch no longer echoes `err.message` (that is finding #59, the SQL error leak at line 149, which lives in this same handler).

## 2. Why it fixes the root cause

The root cause is that `searchQuery` crossed the boundary between data and SQL code: it was spliced into the query string, so the parser treated its characters (`'`, `UNION`, `--`) as SQL syntax rather than as a search value.

With a bound parameter, the driver sends the SQL text and the value over separate channels. The value is never parsed as SQL, so `' OR '1'='1`, the `UNION SELECT ... FROM users` exfiltration, and the stray-quote error all become literal search text matched against `name`. This is not a blocklist of known payloads; it closes the injection channel itself, so unknown payloads are covered too. I deliberately kept the `%...%` wildcards wrapped around the *value* passed to the driver, not in the SQL, which preserves substring search while keeping the input as data.

Dropping `err.message` from the response removes the information disclosure: a DB error now returns a generic message instead of leaking the SQLite engine error (and, via crafted input, query internals).

## 3. What could break

- **Functionality:** Substring search still works identically for normal keywords (`iPhone` -> same one row). Behaviour differs only for inputs containing `%`, `_`, or `\`, which LIKE treats as wildcards. That was already true in the old code, so this is not a regression. If exact-literal matching of those characters is ever required, add `ESCAPE '\'` and escape them, but that is out of scope here.
- **Other callers:** The change is local to the `/api/products` search branch. The `else` branch (no search) is untouched. No other route builds SQL by concatenation (I checked: every other `db.run`/`db.get`/`db.all` already uses `?` placeholders), so nothing else depends on this sink's old string-building behaviour.
- **Error-response shape:** Any client that parsed the old `<h1>Database Error</h1>` HTML body would now get JSON. In practice the frontend expects a JSON product array here, so this is safer, not breaking. The PoC checkpoint `chk_error_leak` is *expected* to flip from PASS to FAIL after the fix, which is the intended signal (see below).

## 4. How to test

Re-run the existing PoC against a running backend:

```
cd eshop-sut/backend && npm install && node server.js      # terminal 1
python scripts/poc_injection.py                            # terminal 2
```

Expected results after the fix, per case in [poc_injection.py](scripts/poc_injection.py):

| Case | Before | After fix | Meaning |
|------|--------|-----------|---------|
| SQLi-0 baseline | PASS | PASS | normal search still returns the 1 `iPhone` row |
| SQLi-1 `' OR '1'='1` | PASS | **FAIL** | now returns 0 rows (no product named literally `' OR '1'='1`), injection no longer dumps the table |
| SQLi-2 broken-syntax `'` | PASS | **FAIL** | no 500, no raw SQLite error leaked |
| SQLi-3 UNION exfil | PASS | **FAIL** | treated as a literal name, 0 credential rows returned |
| XSS-1 | PASS | PASS | unrelated (stored XSS, different sink), unaffected |

The PoC is written to assert the *vulnerable* behaviour, so a correct fix makes SQLi-1/2/3 report FAIL. That flip, from 5/5 to 2/5 passing, is the evidence the fix works. If you want the script to double as a regression guard, I can add fixed-mode checkpoints (e.g. assert SQLi-1 returns 0 rows and SQLi-2 returns HTTP 200 with no `SQLITE_ERROR`) so a green run means "patched", rather than inverting the current semantics.

One manual confirmation if you prefer by hand:

```
curl "http://localhost:3000/api/products?search=' OR '1'='1"
```
Before: full product list. After: `[]`.

Want me to write the edit into [server.js](eshop-sut/backend/server.js#L144) on a branch, or leave the code to An since A05 Injection is his assignment?
