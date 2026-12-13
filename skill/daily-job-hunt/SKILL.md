---
name: daily-job-hunt
description: Daily job search and application routine. Use when the user says "run my daily job search", "daily job hunt", "search today's jobs", "find and apply for jobs posted today", or types /daily-job-hunt. Searches LinkedIn, Fuzu, BrighterMonday and target company career sites for jobs posted in the last 24 hours, shortlists the ones that fit the user's targets, tailors a CV and cover letter for each, fills the applications and submits only after the user approves.
---

# Daily job hunt

Everything you need lives in the **job-kit folder**. Default location: `~/job-kit/` — if the user keeps it elsewhere, use that path everywhere below.

Read these first, every run:
1. `profile-facts.md` — the only facts you may use (experience, numbers, contacts, referees, accounts).
2. `targets.md` — priority industries, target companies, role titles, fit rules and pay floor.
3. `applications-log.md` — every job already applied for, skipped or closed. Never apply twice.
4. `cv-generator/content.js` — the user's details as the CV generator uses them.

**If any of these is missing or still holds `<placeholders>`, do not search yet. Run "Step 0 — First-time setup" first.**

## Step 0 — First-time setup (run once, or whenever the files above are missing or incomplete)
Tell the user the skill needs a few things before it can work, and ask for them in one message:

1. **Your current CV** — upload it (PDF or Word). This is the main source of facts.
2. **Your LinkedIn profile** — the URL, or a PDF export (LinkedIn → your profile → More → Save to PDF). Used to fill gaps in the CV.
3. **Certificates and transcripts** (optional) — PDFs of degrees and certificates, so grades and dates are exact.
4. **Two referees** — name, job title, organisation, phone, email and how they know you. Tell the user to get each referee's permission before their details go on a CV.
5. **What you are looking for** — the country and cities, the industries and companies you want, the job titles you would accept, the ones you would not, your current salary and the lowest pay you would take, and whether you would relocate.
6. **Job sites you use** — which ones (LinkedIn, Fuzu, BrighterMonday, Indeed, etc.) and which email each account uses. Ask them to sign in to those sites in the browser Claude will use; never ask for passwords.
7. **Personal details forms often ask for** — date of birth, nationality, work permit, notice period, driving licence, languages. ID and passport numbers are never stored: the user types them on each form.

Then:
- Create the job-kit folder if it does not exist, copy the `*.example.md` files to `profile-facts.md`, `targets.md` and `applications-log.md`, and copy `cv-generator/content.example.js` to `cv-generator/content.js`.
- Fill `profile-facts.md` and `content.js` only from what the user gave you. Where something is unclear (dates, numbers, titles), ask; never guess or invent.
- Fill `targets.md` from answer 5, including search keywords.
- Run `npm install` in `cv-generator`, then make a test CV with `node make.js example-jobs.json <test folder>` and show it to the user. Fix anything they want changed before the first real search.
- Tell the user setup is done and what to say to start: "run my daily job search".

## Step 1 — Search (jobs posted in the last 24 hours)
Use the browser the user is signed in on (LinkedIn, Fuzu, BrighterMonday, etc.). Run searches in parallel where you can. The examples below are for Kenya; change the country/location filters to match `targets.md`.
- **Fuzu:** in a fuzu.com tab, call `fetch('/api/v1/browse/page_info?path=/job&filters[country_id]=1&filters[published]=day&page=N')` for N=1.. until `page_info.jobs` is empty. Each job has `title`, `company_name`, `location`, `category`, `seniority_level`, `description`, `requirements`, `campaign_end_date`, `path`.
- **LinkedIn:** `https://www.linkedin.com/jobs/search-results?skipRedirect=true&keywords=<kw>&location=<country>&f_TPR=r86400`, once per keyword in `targets.md` plus target company names. Read with get_page_text. Open a job via `/jobs/view/<id>/` and read `document.body.innerText` after "About the job".
- **BrighterMonday:** fetch `/jobs?q=<kw>&sort=latest` (same keywords) from a brightermonday.co.ke tab; keep listings marked "today"/"yesterday".
- **Company career sites:** any target company with a public job board, e.g. Ashby `https://api.ashbyhq.com/posting-api/job-board/<company>` (use `publishedAt`) or Pinpoint `https://<company>.pinpointhq.com/postings.json`.
- Drop anything already in `applications-log.md`.

## Step 2 — Shortlist and report
Apply the fit rules in `targets.md`. Present one table to the user:
- **Target industries — strong fit**, **Target industries — stretch**, **Outside your target industries but fits your CV**.
- For each: company, role, location, posted, closes, one-line why it fits / the gap, link.
- Say plainly if nothing new fits today.

## Step 3 — Prepare applications (for the jobs the user picks, or all strong fits if they said "apply")
- Make a dated folder: `<jobs folder>\<MONTH>\<D>th <Month>\Applications\NN <Company> - <Role>\`.
- Write a jobs JSON (one object per job: folder, short, company, role, headline, profile, skills[], letter, emailLine; optional senior[]/regional[] bullet overrides, achievements[], referral) using ONLY facts from `profile-facts.md`, tailored to that job's description. Then run:
  `node <job-kit>/cv-generator/make.js <jobs.json> <Applications folder>`
  (run `npm install` inside `cv-generator` first if `require('docx')` fails).
- Convert the .docx files to PDF before any upload.
- **CV format is fixed by the generator and must not change:** Times New Roman; 12 pt body text; larger name/headline/section headings; name, contact line, LinkedIn line and headline **centred** and **all solid black**; Languages section; Referees section at the end. If you ever build a CV another way, follow these same rules.
- Cover letters: ~250–320 words, specific to the advert, human tone, one honest line on any experience gap.

## Step 4 — Fill the application, then ask before submitting
- Fill every field from `profile-facts.md`. Questions only the user can answer (salary figure, consents, relocation to a specific town, anything new): ask, batched.
- **Never submit without the user's explicit yes in chat for that application** (a batch yes naming the applications is fine). Never type passwords or one-time codes; never create an account without asking; never accept new terms without asking. The user types ID numbers themselves.
- If the browser cannot attach files: tell the user exactly which file to upload (full path), then verify the upload before submitting. Do not inject files or work around site security (e.g. Cloudflare checks or CAPTCHAs) — stop and tell the user.
- After submitting, confirm the success page/message, then add a row to `applications-log.md` (date, company, role, where, status, folder).

## Step 5 — Close out
Give a short summary: submitted (with confirmation), prepared but waiting on the user (and what they must do), skipped (why), and the deadlines that are close.
