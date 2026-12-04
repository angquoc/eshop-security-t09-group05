# Final Reflection

Nguyễn Thị Ánh Ngọc (23120061), Group05. Seminar T09: Security Testing (SAST/DAST) on EShop, CS423/CSC13003 Software Testing, 2026.

In this seminar I covered the theory part, the audit of A06 Insecure Design, A09 and SSRF, the AI part, the in-class activity, and the coordination of the group. I also built the final slide deck from the Semgrep chapter of An and the ZAP chapter of Hương.

The most useful thing I learned is that each type of vulnerability leaves different traces, and the traces decide the tool. Injection leaves a pattern in the source code, so a SAST rule can find it. Broken access control shows only when a request is sent with the wrong role, so it needs DAST with two accounts. Insecure design breaks a business rule that no scanner knows, so the tester has to compare the requirement with the code. That is where I used AI, and it worked best when it read one requirement and one handler at a time.

Working with AI changed how I check work. AI wrote most first drafts quickly, but several were wrong in ways that looked right: a bug it could not see because the code was not in its input, a wrong line range stated with confidence, quiz questions that gave the answer away. I now treat every AI conclusion as a hypothesis and confirm it with a real request, a test run or the source file.

The rehearsal with our lab instructor on 27/11 showed that our slides were too long and out of order. Rebuilding the three vulnerability chapters on one 9-step frame (concept, output the tester needs, how to find it, tool choice, how the tool works, demo, result and PoC, fix, limits) made the talk easier to follow. If I did the seminar again, I would fix that frame at the start, not after the rehearsal.

As coordinator, I learned that giving each file one owner avoids conflicts, and that writing decisions down with dates saves time when plans change, as when our presentation moved from 25/11 to 2/12.
