# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated: static HTML/CSS/JS with no build step or framework. The old site was two hand-written HTML files. The content is small and mostly static, and the only interactive part (the speech transcriber) uses the browser's Web Speech API, so a framework isn't needed.

Hosting: GitHub Pages, from this repo (`joshuaaachoo/jz`).

## Users

Recruiters and hiring managers looking at Joshua Sze for data science and machine learning internships come first. They arrive from a resume, LinkedIn, or an application, skim quickly, and decide whether he is rigorous enough to interview. Then they open the resume, the GitHub profile, or a contact link. Friends and other players are a secondary audience.

## Product Purpose

Joshua's personal website, rebuilt to replace the old version. The rebuild drops projects he no longer works on, and the site now presents him professionally as an NYU Data Science and Mathematics student who ships real things. It succeeds when a recruiter understands his education, experience, and strongest work in under a minute and can reach him or his resume in one click.

## Positioning

He builds working things, and visitors can use them. The voice-controlled snake game and the live speech transcriber run in the browser, so the site shows his work directly. The TFT analytics project shows full data science work on real API data, from the ETL pipeline through modeling to a custom metric.

## Capabilities and Constraints

Content in scope (confirmed 2026-10-11):

- **TFT Meta Analytics**: Python ETL pipeline on the Riot API (660+ matches, 5,200 boards), a Random Forest Top 4 classifier (81% test accuracy vs. 50% baseline; train/test split by match, confirmed 2026-10-11), and the "Item Delta" metric. Known limitation, stated on the site (2026-10-11): final boards are recorded at elimination, so survivorship bias inflates the 81% and confounds Item Delta. Repo: https://github.com/joshuaaachoo/TFT-Meta-Analytics
- **FTC robotics**: Team 22360. Captain for Powerplay (2023) and Centerstage (2024), mentor for Into the Deep (2025). Covers TensorFlow Object Detection, CAD, programming, and awards. Awards (all confirmed true 2026-10-11): Design Award and 3rd Place Control Award nomination (NY-NYC Qualifier 6, 2023); advanced to the NYC FTC Championship (2024); Winning Alliance (2024); Inspire Award 2nd Place (2025); Design Award (2025).
- **lipsync snake**: snake controlled by speech. https://joshuaaachoo.github.io/lipsyncSnake/
- **Speech transcriber demo**: a live in-page demo built on the Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`). It must handle browsers without support gracefully. The old site used `alert()` for this.
- **Education**: New York University, College of Arts and Science, Data Science and Mathematics, expected May 2028. Previously at Stony Brook University (2024–2025).
- **Experience**: IT Technician, NYU Bobst IT Services (Aug. 2025–present).
- **Links**: resume PDF, GitHub (github.com/joshuaaachoo), email (joshsze623@gmail.com), LinkedIn (linkedin.com/in/joshua-sze), Discord (joshuachoo).

Removed as deprecated. Do not bring these back:

- deicide (game) and the lore-codex link
- spyfall
- Riot Games Rift Rewind Hackathon project

Open and undecided:

- **Resume PDF**: no file yet. The text is in `../.hiring-panel/2026-10-11-joshua-sze/RESUME-IMPROVED.md` and still has `[ADD]` placeholders to fill in. Joshua must provide the final PDF.
- **Degree type** (B.S. or B.A.): not confirmed.
- **Name on the site**: "Joshua Sze" (resume, LinkedIn) versus "josh z" / "joshuachoo" (old site, handles). Use the professional name unless he says otherwise.

## Brand Commitments

The voice is professional: plain, direct, standard capitalization. This deliberately replaces the old site's all-lowercase, joking tone ("i build stupid things for fun"). No visual identity is carried over by commitment. The old site's cream background, brown text, Courier font, and typewriter animation are evidence of the past look, not requirements.

## Evidence on Hand

- Old site: `index.html` and `projects.html` in this repo (last commit 2026-06-02)
- Resume text: `../.hiring-panel/2026-10-11-joshua-sze/RESUME-IMPROVED.md`
- Live projects: lipsyncSnake (GitHub Pages) and the TFT-Meta-Analytics repo
- Not on hand: headshot, project screenshots, resume PDF, testimonials. Do not invent any of these, and do not invent metrics, users, or awards.

## Product Principles

1. **Recruiters first, one minute.** Education, experience, best work, and contact details are easy to find without scrolling through filler.
2. **Show working things.** Wherever possible, link to or embed a demo that actually runs instead of describing it.
3. **Only claims we can back up.** Every number and award must match the resume and be verifiable. Leave out anything unconfirmed.
4. **Current work only.** Projects that have gone stale get removed, not archived on the page.
5. **Light to maintain.** Static files that Joshua can edit by hand and deploy by pushing to GitHub Pages.

## Accessibility & Inclusion

The speech demo needs a non-voice explanation and a clear unsupported-browser state. Mic permission must not be requested until the user clicks to start.
