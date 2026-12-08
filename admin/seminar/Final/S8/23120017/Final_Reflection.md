# Final Reflection

Trần Thanh An (23120017), Group05. Seminar T09: Security Testing (SAST/DAST) on EShop, CS423/CSC13003 Software Testing, 2026.

In this seminar I covered A05 Injection and A10 Mishandling of Exceptional Conditions with Semgrep, the SAST tool of our group. My part had 7 bugs: the SQL injection in the product search, three XSS sinks, the SQL error sent to the client, ignored callback errors and an import without a transaction. I wrote the PoC with checkpoints, the custom Semgrep rules and their tests, my sections of the User Guide and the Injection chapter of the slides, recorded the Semgrep clips, and presented my part on 2/12.

The most useful thing I learned is that a ruleset name is not coverage. The OWASP ruleset reported none of my 7 bugs, and of 13 public rulesets only one found the SQL injection and none found the XSS sinks. Five rules written for EShop's own code found all 7. Static analysis also has a limit: It finds the line, but only running the app showed that bug #25 hits the attacker's own session while #26 reaches the admin. I also learned that a rule is code and needs its own tests, with cases that must match and cases that must not.

AI wrote most of my first drafts and ran the tools for me. It was also wrong with confidence. From W04 it said the ignored-error bug was too hard for a Semgrep rule. I only found out in W11, when I asked whether the group had simply not done it and had it try: The rule worked and found 18 callbacks, 4 more than our grep, which had missed every callback written as function (err). On the morning of the talk I also found that its explanation of "Blocking" on my slides was wrong, by checking our saved output.

If I did the seminar again, I would test every "cannot be done" and every explanation of tool output when it is written, not weeks later. I would also start from the output a tester needs and then choose the tool, the order our lab instructor asked for at the rehearsal.
