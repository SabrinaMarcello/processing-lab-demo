# Processing Lab - verification report

Verified locally on November 30, 2026. Generic fictional proof of concept, version 1.0.

## Browser checks

Headless Chromium served the course from a repository-style subpath. Full interactive walkthrough and boundary-score checks passed.

- PASS: Later lessons and final assessment are locked initially
- PASS: Intake gate requires all three inspected fields and both practices
- PASS: Mid-lesson progress survives reload
- PASS: Signed arithmetic rejects the wrong sign and source correction balances
- PASS: Editing a preview amount preserves typing focus and removes stale release
- PASS: Changing preview inputs invalidates release readiness
- PASS: Simulation requires preview, release, and receipt verification
- PASS: Unanswered final questions block submission
- PASS: 70% fails; required review blocks a second attempt
- PASS: Reload does not reset the attempt count
- PASS: Second attempt can pass and completes the course
- PASS: Exported record matches both assessment scores
- PASS: Exactly 80% passes
- PASS: Two failed attempts block a third and leave course incomplete
- PASS: Explicit reset clears history; Cancel preserves it
- PASS: Phone overview and lesson fit without horizontal overflow
- PASS: Reviewer key includes six practices and all ten final answers
- PASS: Extracted local HTML opens without a web server
- PASS: No browser JavaScript errors in tested flows

## SCORM adapter and resilience

A local parent-window SCORM API simulator was used. These results do not establish real LMS compatibility.

- PASS: SCORM initializes and reports incomplete before assessment
- PASS: Reset is disabled when launched through an LMS
- PASS: Knowledge check writes an LMS interaction
- PASS: LMS suspend data restores lesson progress
- PASS: 80% score, passed status, ten final interactions, and bounded resume data sent to LMS
- PASS: LMS reload preserves passed status and result
- PASS: SCORM finish called on frame exit
- PASS: LMS commit failure is visible to the learner
- PASS: A new LMS entry ignores prior resume data
- PASS: LMS initialization failure is visible
- PASS: Unavailable browser storage is visible
- PASS: Keyboard activates course navigation and intake controls
- PASS: Lesson fits phone, tablet, and desktop widths

## Package and visual review

- JavaScript syntax checks passed.
- Manifest parses as XML; every declared resource file exists.
- Original company branding and proprietary process identifiers are absent from course files.
- Desktop overview, simulation, results, phone layout, and all four guide pages were visually reviewed.
- Reviewer key is generated from the same answer data used by the course.
- There are no runtime network dependencies; all course assets are in this package.

## Still requires your environment

- GitHub Pages deployment is configured separately from these local tests. Check the repository's latest Pages deployment for hosting status.
- Real LMS import, reports, launch/exit behavior, and resume, if testing an LMS.
- Safari/iPhone and other browser-engine testing; mobile screenshots used a Chromium viewport.
- Full screen-reader and accessibility audit.

GitHub mode has browser-local state and author reset controls. It is appropriate for a functionality demonstration, not secure or independently verified training records.
