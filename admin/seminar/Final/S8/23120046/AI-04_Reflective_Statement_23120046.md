**Faculty of Information Technology (FIT) – Ho Chi Minh City University of Science (HCMUS)**

**CS423 / CSC13003 – Software Testing (AI-augmented · 2026)**

**AI POLICY · TEMPLATES — 2026 v1.0**

# Reflective AI Use Statement

*For major Seminars. Required when submitting at AI Category 4 or 5.*

*Adapted from Med Kharbach, PhD (2026) — AI Use Policy Templates for Higher Education. CC BY-NC-SA 4.0. This adaptation is prepared for FIT@HCMUS – CS423 / CSC13003 Software Testing course.*

## 1. Project & Author Info

| Field | Value |
|---|---|
| Course: | CS423 / CSC13003 – Software Testing |
| Project / Capstone title: | T09 Security Testing (SAST/DAST) on EShop |
| Team members (if group): | 23120017 Trần Thanh An, 23120046 Hồ Thùy Hương, 23120061 Nguyễn Thị Ánh Ngọc |
| Student name: | Hồ Thùy Hương |
| Student ID: | 23120046 |
| Submission date: | 11/12/2026 (final package) |

## 2. Reflection Questions

### 1. How did AI support your work?

*Describe specifically where and how AI tools contributed to this project: test design, scenario brainstorming, code generation, log analysis, defect triage, documentation, presentation prep, or other tasks.*

Claude in Claude Code was my assistant for the whole ZAP part. It wrote the first ZAP Automation Framework plan with checkpoints, the custom passive rule and the data-driven job, drafted my User\_Guide sections and the ZAP slides, wrote recording guides, cut and subtitled my demo clips, and drafted the theory video and my talk. It also explained ZAP concepts I had to present (spider, Requester, status codes).

### 2. What did you accept, reject, or revise from AI outputs?

*Identify which AI suggestions you incorporated, which you discarded, and how you adapted material to fit the spec, ISTQB principles, or your own analysis.*

I accepted the plan and the data-driven job after running them before and after the fix. I rejected two theory-video storyboards that replayed slides or repeated the demos, 4 extra ZAP rules that the slides did not explain, and 6 edits to another member's slides. I revised the ZAP slides one by one: shorter titles, a clearer rule definition, merged slides, and my own definition and example on slide 38.

### 3. What errors, biases, or limitations did you notice in the AI outputs?

*Concrete examples: hallucinated functions, wrong boundary, missed security case, confused metrics (e.g., p95 vs top 5%), invented citations, etc.*

The AI sometimes judged from documents instead of the real material: It said my video had no Record and Playback step without checking the frames, and it claimed EShop tokens expire, while jwt.sign has no expiresIn. Its recording guide missed preconditions (restart the backend, browser cache), which broke takes. It also went past the scope I gave, editing other files and pushing before I reviewed.

### 4. How did you verify information, sources, or claims provided by AI?

*Describe the verification method (ran the test, checked the spec, looked up RFC, asked TA, cross-checked another tool, executed on real SUT).*

I ran the ZAP plan on the real EShop before and after the fix, recorded every demo step myself in ZAP Desktop, checked ZAP alerts with curl, checked code claims in server.js, and asked the AI to show the frame or the line behind a claim when I doubted it.

### 5. What did you learn through this project that you could not have learned by simply accepting AI output?

*Reflect on your own intellectual contribution. How did AI shape (or fail to shape) your understanding of testing? What is one principle you will keep for future work?*

A clean baseline report does not mean the app has no access-control bugs: Our scan found 0 of 5. These bugs show only when a request is sent with the wrong identity and compared with what the specification expects, so the tester must bring that knowledge. Recording the demo by hand made me understand each step well enough to explain it. The principle I will keep: An AI claim is only a proposal until a run, a frame or a line of code confirms it.

## 3. AI Categories Used

Mark all that applied at any stage of the project:

- &#9744; Cat. 1 – No AI
- &#9745; Cat. 2 – AI for preparation only
- &#9745; Cat. 3 – AI for feedback / revision
- &#9745; Cat. 4 – AI-assisted production
- &#9745; Cat. 5 – AI-integrated work

## 4. Author Signature

*By signing below, I confirm that this reflective statement is honest and accurately represents how AI was used in this project. I take full intellectual responsibility for the final submission.*

## Signature

| Field | Value |
|---|---|
| Student name (printed): | Hồ Thùy Hương |
| Student ID: | 23120046 |
| Class / Cohort: | Kiểm thử phần mềm - CQ2023/3 |
| Course: | CS423 / CSC13003 – Software Testing |
| Instructor: | Lâm Quang Vũ |
| Date: | 09/12/2026 |
| Signature: | <img src="signature_23120046.png" alt="Signature" style="height:1.8cm"> |

## References

- Kharbach, M. (2026). AI Use Policy Templates for Higher Education. CC BY-NC-SA 4.0.
- ISTQB Foundation Level Syllabus (latest version).
- Hardman, P. (2025). A Post-AI Learning Taxonomy.
- Fuster Rabella, M. (2025). OECD Education Working Paper No. 338.
- Perkins, M., Roe, J., & Furze, L. (2025). AI Assessment Scale.
- Anthropic (2025). Building reliable AI test agents — engineering blog.
- DeepEval & Promptfoo documentation — testing frameworks for LLM systems.
