# Processing Lab: Batch review & release

[Download the original SCORM 1.2 ZIP](downloads/Processing_Lab_SCORM12.zip) · [Reviewer answer key](answer-key.html) · [Printable setup and answer key](Testing_Guide.pdf)

A generic, fictional proof-of-concept course. No real company branding, business procedures, client records, screenshots, or financial data are included. “Harbor Desk” is an invented training workspace.

## Fastest GitHub Pages test

1. Download and unzip **Processing_Lab_GitHub.zip** on your computer.
2. In your personal GitHub account, create a new repository named `processing-lab-demo`. A public repository works with GitHub Free. Do not put real work content in this test repository.
3. Use **Add file → Upload files**. Upload the extracted files so **index.html is at the repository root**, alongside styles.css, content.js, tracking.js, and app.js. Upload the files, not the ZIP and not a containing folder. Commit the upload to `main`.
4. Go to **Settings → Pages → Build and deployment**. Select **Deploy from a branch**, choose **main**, choose **/(root)**, and save.
5. Wait for GitHub's deployment to finish, then open the address shown under Pages / Visit site. It is generally `https://YOUR-USERNAME.github.io/processing-lab-demo/`.
6. Use **Help & testing → Open the reviewer answer key** beside the course. The printable Testing_Guide.pdf includes the same answers and test paths.

No npm, terminal, paid hosting, API keys, or external services are required. If your upload screen omits the hidden `.nojekyll` file, this simple static course still works; include it when using Git.

GitHub instructions verified November 30, 2026:
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Local test

You can double-click index.html in the fully extracted folder. Browser storage behavior under a local file URL varies. For a closer hosting test, serve the folder with `python3 -m http.server 8000` and visit `http://localhost:8000`.

## Included interactions

- Six sequential lessons with locked progression and a persistent sidebar.
- Three inspectable intake fields, a click-to-sequence activity, multi-select record review, code lookup, signed balancing inputs, exception routing, batch entry/preview/release simulation, and handoff evidence review.
- Coaching on incorrect practice responses; practice retries are unlimited.
- Ten scenario questions; one point each; exact-match grading on multi-select; 80% pass; two submitted attempts; highest score retained.
- A required review check before attempt 2. No timer. Job aid available throughout.
- Save/resume, downloadable JSON test record, printable result, answer key, and explicit browser-only reset.

## Scoring and reset

Practice completion unlocks lessons but does not contribute to the final score. Course completion requires all six lessons and a score of at least 80%. Submitting below 80% records Failed. A later passing second attempt records Passed. Two failures leave the course Failed; no third attempt is offered.

Help & testing → Reset this demo deletes this course's browser data for this path. This is an author testing utility, not secure learner attempt enforcement. It is disabled when an LMS API is found. An LMS administrator must manage fresh LMS attempts.

## GitHub Pages is not an LMS

In standalone mode, progress is saved in localStorage for the current origin/path and browser profile. It does not follow a learner across devices; clearing browser data resets it. Storage failures display a warning. Assessment attempts and gating are client-side and can be bypassed by someone who modifies browser data or source code. The public test key is deliberately included. There is no learner identity, gradebook, server, or automatic later import to Saba. Exported JSON is self-reported test evidence, not verified training completion.

## SCORM 1.2 package

This same ZIP also includes imsmanifest.xml at its root. You can upload the intact ZIP to a SCORM 1.2 LMS for a separate compatibility test. index.html is the launch page. The adapter looks for the standard parent/opener API. If none is present, it uses browser mode.

When connected, the course initializes a SCORM session, restores cmi.suspend_data, writes lesson_location, lesson_status, score.raw/min/max, session_time, and interaction results, and commits progress. The resume data is kept within the SCORM 1.2 4,096-character limit. An LMS new entry (`ab-initio`) starts a new state; LMS resume data takes precedence over browser data. API write/commit failures are shown to the learner. The final status is `passed` only at 80% or higher, `failed` after a failed submission, and `incomplete` before any submission. The final assessment determines the score; knowledge checks are recorded separately.

Local testing uses a simulated SCORM API. This is not certification, a real Saba test, or proof that a particular LMS configuration will accept the package. Test reporting and resume in the target LMS before using it for actual training. SCORM 1.2 permits differences in support for interaction details.

SCORM runtime reference:
https://scorm.com/scorm-explained/technical-scorm/run-time/run-time-reference/

## Files

- index.html: course shell.
- styles.css: generic visual theme and responsive layout.
- content.js: fictional rules, lessons, assessment items, and answer key data.
- app.js: activities, gating, scoring, review, and result export.
- tracking.js: standalone / SCORM 1.2 persistence adapter.
- answer-key.html + reviewer.js: testing companion.
- Testing_Guide.pdf: printable answers and hosting/test instructions.
- imsmanifest.xml: single-SCO package declaration.
- QA_Report.md: completed local checks and remaining deployment checks.

## Design intent

The course tests application skills: verify an intake; find invalid records; calculate and research a difference; route exceptions; complete a batch; confirm final evidence. Each is practiced in its lesson and assessed through a new scenario. All operational rules are invented assumptions for this demo. The 80% threshold comes from the request; two attempts follow the requested prior course pattern. The duration is an estimate, not a measured completion time.

Native buttons, labels, fieldsets, visible focus, keyboard-operable sequencing, text feedback, reduced-motion support, and responsive layouts support access. No information is conveyed through color alone. Keyboard and automated layout checks do not constitute a complete assistive-technology audit.

Recommended next review: the course owner should test the published GitHub URL in her own browser. For future LMS use, an LMS administrator should validate import, attempts, resume, interaction reports, and score/status in the actual platform.
