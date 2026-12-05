# Final Reflection

Hồ Thùy Hương (23120046), Group05. Seminar T09: Security Testing (SAST/DAST) on EShop, CS423/CSC13003 Software Testing, 2026.

In this seminar I covered A01 Broken Access Control with OWASP ZAP, the DAST tool of our group. I ran the baseline scans, built a ZAP plan with checkpoints, a data-driven job and a custom passive rule for the five access-control bugs of EShop, wrote my part of the User Guide and the ZAP slides, made the demo and theory videos, and presented the ZAP part.

The most useful thing I learned is why a scanner alone is not enough for access control. Our baseline scan found 0 of the 5 bugs, because nothing looks wrong in a single response. The bugs only show when the same request is sent with another identity and the answer is compared with what the specification expects: 403 for a normal user on an admin route, 404 for someone else's order. Bug #5 even needs a rule on the response content, because 200 is the correct code there. A tool can repeat these checks, but the tester has to supply the expected results.

AI helped me a lot. It wrote most first drafts, from the ZAP plan to subtitles. It was also wrong in ways that looked right. It said my video had no Record and Playback step without looking at the frames. It claimed EShop tokens expire, and it edited another member's slides. I found these by asking for the frame or the line of code behind each claim, and by running the plan before and after the fix.

If I did the seminar again, I would record the demo by hand from the start. In the end I re-recorded it step by step in ZAP Desktop, and only then could I explain every step without notes. I would also ask the AI for proposals before any edit from day one, not only in the last weeks.
