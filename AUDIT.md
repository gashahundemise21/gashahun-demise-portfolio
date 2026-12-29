# Source audit — 9 October 2026

Target folder was empty and was not a Git repository. No existing assets, CV, employment documents, or unrelated work were present.

## Sources

- User-supplied identity, positioning, GitHub and LinkedIn links.
- https://gashahundemise.netlify.app/ and published `/assets/index-DKf20mWf.js`: biography, B.Sc. Electrical & Computer Engineering at AASTU, class of 2025, Computer Vision Researcher at EAII, email demisegashahun@gmail.com, and skills. These are self-published profile statements, not independently verified employment or education records. Employment dates were unavailable and omitted.
- https://api.github.com/users/gashahundemise21/repos?per_page=100: public repository inventory.
- SaaSForge README, architecture, repository tree, and `backend/app/api/deps.py`: implemented software stack and organization resolution. No deployment, security, adoption, or performance claim is made. Individual contribution history remains unverified.
- TaskFlow README, package.json, Board.tsx, and repository tree: React/TypeScript Kanban components and test files. No upstream tests or deployment were verified.
- Enset-Disease-Guard-EdgeAI and AutoAnnotate-CV-Dataset-QA trees: README only. Edge-Anomaly and tracker READMEs were also title-only. They cannot substantiate model metrics or completed ML systems.
- LinkedIn could not be read using the web reader; no additional details were inferred.

## Previous portfolio assessment

Strengths: clear identity, published biography, categorized skills, accessible contact information. Improvement opportunities: aggregate project counts and accuracy ranges lack source evidence; profile links differ from the user-provided current links; source-backed case studies need more depth. The new site omits those metrics, uses the user's links, and distinguishes implemented work from proposals.

No CV or verified live project demo was found. No placeholder downloads, forms, fake dashboards, or metrics were added. Model methodology, dataset size, class balance, explainability output, and edge results remain unavailable. Enset's future steps are explicitly proposals.

## Implementation plan

Create a concise editorial design in Next.js; separate content and presentation; add source-backed project notes; integrate privacy-conscious Vercel analytics; validate lint, types, build, routes, mobile navigation and accessibility; attempt authenticated Vercel deployment.

## Owner update — 9 October 2026

The owner supplied `Gashahun Demise.pdf` and explicitly requested a public resume download and contact email gashahundemise21@gmail.com. The PDF was checked as a readable one-page document with no encryption or JavaScript, and visually reviewed. It is published byte-for-byte unchanged. Its statements are owner-provided resume content; publishing it does not independently verify its research metrics. The website contact email now uses the owner's explicit correction.

## Redesign audit — 29 October 2026

Sources used for this version:

- **Resume (primary).** The previously published one-page resume (sha256 `adb81550…`) and its 22 October rewording agree on roles, dates, education and projects. A 15 October two-page version conflicts with them (degree 2016–2021, internship 2020–2021, GPA 3.85, "5+ years"); it was not used.
- **PhD.** Removed from the site at the owner's request (29 October 2026). A "fast-track master's pathway" in that resume still contained a template placeholder and was left out.
- **Enset study.** Unpublished. The site shows only the title and a one-line teaser; results, dataset details and methods are withheld until publication (owner's decision, 29 October 2026).
- **Hope Lounge.** Resume, plus the project's own system documentation (March 2026) for the architecture. `Gosa5497/qr_menu` is now private and `hopeloungemenu.com` serves a cPanel default page, so neither is linked. The 50% staffing figure is shown as the owner's own reported figure.
- **SaaSForge / TaskFlow.** Public repositories; listed as "other public code" with modest claims. SaaSForge commits are authored by a generic assistant identity, so no individual engineering claims are made beyond the repository's contents.
- **Not used:** dataset photographs and Grad-CAM images (institutional research data; publication not confirmed), the owner's profile photo, the phone number.

## Resume update — 10 December 2026

Source: the owner's `Gashahun_Demise_resume_latest.pdf` (24 November 2026, three pages), supplied for this update. Its roles, dates, education and project list agree with the 29 October sources.

Added from the resume:

- **Experience.** Tensium, AI/ML Engineer – RL Environment Development (contract, 2026 – present) and AfterQuery, AI Research & Evaluation Specialist (contract, 2026). One more EAII duty (reproducible development through dataset validation, performance analysis and experiment records).
- **Projects.** Automated Evaluation and Monitoring Dashboard (Jun 2025 – present) and Python Automation and Data Validation Toolkit, both without public links. Their "up to 30%" response-time figure and Hope Lounge's "over 85%" monitoring and reporting figure, plus the internship chatbot's "estimated 50%", are shown as the owner's own figures.
- **Certification.** Full-Stack Development, WabiSkills (Yomtech Global's educational platform), Sep 2026. Dates added to both certifications.
- **Skills.** AI evaluation (RL environments, graders, benchmarks, rubrics, adversarial evaluation), Vite, Tailwind CSS, Node.js/Express, PyTest, Jest and Postman.
- **Positioning.** Headline follows the resume: AI Engineer · Computer Vision Researcher · Software Developer.

Withheld at the owner's request (10 December 2026): the AgriScan/enset results, dataset size and accuracy figures listed in the resume stay off the site until the paper is public (the content test now also blocks `97.5`). The resume PDF stays on request by email, since it carries the phone number and those figures. Task details from contract work beyond the resume's own wording are not published.

## Redesign — 15 December 2026

Layout and copy rewritten after a reference portfolio the owner chose (structure only: numbered sections, a track-record row, short work cards, a process strip, an availability table). No new facts were added; everything still comes from the 10 December sources above.

- **Shorter copy.** Experience is one sentence per role instead of five or six bullets. The About section, profile card and highlight tiles are folded into the hero and a four-card "What I build" section. The full skills list is kept, collapsed under "Full toolkit".
- **Track record.** Shows the resume's own project figures (50%, over 85%, up to 30%) labelled "self-reported", plus the count of frontier-AI contracts (Tensium, AfterQuery).
- **Availability.** "Open to" repeats the previous contact line. "Roles · Contracts · Research collaboration" and "EAT (UTC+3)" are new wording: they describe current contract work and the Addis Ababa time zone. No response-time promise is made.
- **Unchanged rules.** The enset study still shows only its title, question and teaser. No phone number, no resume download, no private links.
- **Visuals.** The hero dot field and the work-card scenes are decorative illustrations, not model output or project data.

## Visual polish — 15 December 2026

The owner found the redesign plain. This pass changes presentation only; no facts, figures or claims were added.

- **Hero.** An animated dot field with a moving viewfinder replaces the static matrix. A "Currently" panel lists the two current roles straight from the experience data, with the existing "open to roles" line.
- **Motion.** A scrolling strip of tools from the existing skills list, count-up stat values, tick meters that show the same self-reported percentages (the contract count shows two ticks), icons on the capability cards, and fade-up reveals as sections scroll in.
- **Experience.** A dated timeline replaces the four cards. Wording is unchanged.
- **Work cards.** Each card has a small illustration of what the project is (leaf scan, QR order flow, chart, role hub, tenants, Kanban). These are drawings, not screenshots or data.

## Repository update — 27 December 2026

Requested by the owner: remove the GPA, update the projects from the current GitHub repositories, and make the footer name a little smaller. Only public repositories are used; private ones are neither linked nor described.

- **GPA.** Removed at the owner's request. Do not add it back from the resume.
- **Real-Time Multi-Object Tracker** (`RealTime-MultiObject-Tracker-YOLOv11`) and **Edge Anomaly Vision Inspector** (`Edge-Anomaly-Vision-Inspector`). New case studies. Both repositories were title-only on 9 October and now hold code, tests and raw results. Figures come from their READMEs and were checked against the JSON files in `results/`. The inspector README says its INT8 files are 6–8 MB; `int8_accuracy.json` lists 3.7–8.2 MB, so the site says "under 9 MB".
- **Hope Lounge.** The code is now public (`hope-lounge`, 20 December) with a guest demo at hope-lounge.vercel.app, so both are linked. The demo was opened on 27 December: the menu loaded after 51 seconds, because its free server sleeps. The case study now describes the public code: the audit log and inventory are gone from the text because that code does not have them, and Chapa, Cloudinary, Kafka and Keycloak are described as optional. The self-reported results are unchanged.
- **Secure Password Generator** (`secure-password-generator-app`). Added to the projects page only.
- **Skills.** PyTorch, ONNX Runtime, object tracking, anomaly detection and Vitest added, each used in a repository above or in TaskFlow.
- **Not added.** `javascript-amazon-project` (its first commit is "Add the starting files", so it appears to build on starter code) and `amb_cafe_project` (no description).
- **Unchanged rules.** The enset study still shows only its title, question and teaser, and the resume stays on request.

## Skill map and motion — 29 December 2026

Requested by the owner: take some references from a portfolio they chose (https://fitsum-teal.vercel.app), but not its colours. Presentation only; no facts, figures or claims were added.

- **Ideas used.** A map of the stack by area, a light that runs along the process steps, and markers for the current section. All code and drawing is original, in this site's own colours and dot style, and the map uses the existing `skills` list.
- **Not used.** That site's text, colours, images and name-in-particles hero.

## Password generator demo — 29 December 2026

Requested by the owner. A working demo on the Secure Password Generator page, written from the public repository `secure-password-generator-app`: same character sets, look-alike list, length range (4–64) and strength rules, and the same use of the Web Crypto API with rejection sampling and a Fisher–Yates shuffle. The page's outcome changed from "No hosted demo" to "with a live demo on this page". The session list shows the last 5 passwords; the repository's app shows 10.

## Tool logos — 29 December 2026

Requested by the owner: logos in place of the framework names, with the names in the toolkit. The moving strip and the skill map now show logos; the "Full toolkit" is open by default and lists every name. No skill was added or removed. Methods (for example transfer learning), SQL, REST APIs and CI/CD have no single logo and keep their names in the map, as do TensorFlow Lite (its logo is not in the sets used) and Django REST Framework (its logo cannot be read when small). Logos: Devicon (MIT), the same set as the owner's GitHub profile, and Simple Icons (CC0) for ONNX.

## Names in the moving strip — 29 December 2026

Requested by the owner: show a tool's name when the mouse is over its logo in the moving strip, as in the skill map. Names come from `skills`; nothing was added.

## Name colours and headline — 29 December 2026

Requested by the owner: a slow colour animation on the name, and the headline "Researcher @ EAII | AI/ML | RL & Frontier AI Evaluation | Full-stack Developer" after it. The wording is the owner's own. The colours are the site's existing ones. The space above the hero is smaller, so the logo strip still fits on a 1366 × 900 screen.

## Clock in the top bar — 29 December 2026

Requested by the owner: remove the line "AI engineer · Computer vision researcher — Addis Ababa, time" above the name, and show the time in the top bar after "Email me". On phones, where that button is not in the bar, the time is under the name. The links fold into the menu below 1131 px, because the full row does not fit there.

## Professional polish — 29 December 2026

Requested by the owner: AM/PM on the clock, a rating of how professional the site looks, and improvements. Presentation only; no facts, figures or skills were added or removed.

- **Clock.** 12-hour time with AM/PM in the top bar and the footer.
- **Reading size.** No text on the page is smaller than 12 px (labels were 10 to 11 px).
- **Consistency.** "present" for every current role and project, without a second "Now" badge; American spelling throughout; "EAII" is explained in the introduction; the toolkit counts "skills", because it also lists methods.
- **Honest labels.** The enset card says "Paper coming soon" instead of "See the full study".
- **Pages.** Dates have their own line in the project list; case pages show three more projects and a link to all; short pages keep the footer at the bottom; the email address is in small letters.
- **Share card.** The image shown when the link is shared uses the owner's headline and the site's own fonts (SIL Open Font License, in `assets/fonts`).
