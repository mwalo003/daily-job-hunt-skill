# Daily Job Hunt — a Claude skill

A Claude skill that runs your job search every day:

1. **Searches** LinkedIn, Fuzu, BrighterMonday and company career sites for jobs posted in the last 24 hours.
2. **Shortlists** the ones that match your targets: strong fits, stretch roles, and good fits outside your usual industries.
3. **Writes** a tailored CV, cover letter and application email for each job, using only facts you have given it.
4. **Fills in** the application forms and **waits for your yes** before submitting anything.
5. **Logs** every application so it never applies to the same job twice.

The search examples are set up for Kenya, but you can change the country, sites and keywords.

---

## What you need

- **Claude** with skills and a browser it can control: the Claude desktop app (Code tab) with its built-in browser, Claude Code with Claude in Chrome, or similar.
- **Node.js 18+**, which runs the CV generator. Get it from <https://nodejs.org>.
- Accounts on the job sites you use, signed in in the browser Claude controls.
- Microsoft Word or LibreOffice, to turn the .docx files into PDF before you upload them.

## Install

1. **Download this repo.** Click **Code → Download ZIP** and unzip it, or run:
   ```
   git clone https://github.com/mwalo003/daily-job-hunt-skill.git
   ```
2. **Install the skill.** Copy the `skill/daily-job-hunt` folder into your Claude skills folder:
   - Windows: `C:\Users\<you>\.claude\skills\daily-job-hunt\`
   - macOS / Linux: `~/.claude/skills/daily-job-hunt/`
3. **Put the job kit somewhere.** Copy the `job-kit` folder to `~/job-kit/` (your home folder).
   If you put it somewhere else, open `SKILL.md` and change the path near the top.
4. **Install the CV generator.** Open a terminal in `job-kit/cv-generator` and run:
   ```
   npm install
   ```

## First run: what to upload

Start a chat with Claude and say **"run my daily job search"**. Claude will see the kit is not set up yet and start **first-time setup**. Have these ready:

| # | What to give Claude | Why |
|---|---|---|
| 1 | **Your current CV** (PDF or Word) | Main source of your experience, dates and results |
| 2 | **Your LinkedIn profile**: the URL, or the PDF from *Profile → More → Save to PDF* | Fills gaps the CV leaves |
| 3 | **Certificates / transcripts** (optional, PDF) | Exact grades, dates and certificate names |
| 4 | **Two referees**: name, title, organisation, phone, email, how they know you | Printed at the end of every CV. **Ask them first.** |
| 5 | **What you want**: country and cities, industries, target companies, job titles you would and wouldn't take, current salary, lowest acceptable pay, relocation | Becomes your search keywords and fit rules |
| 6 | **Job sites you use** and which email each account is on | Where Claude searches and applies. Sign in yourself; never share passwords. |
| 7 | **Form details**: date of birth, nationality, work permit, notice period, driving licence, languages | Application forms ask for these |

Claude then fills in four files from your answers and asks you about anything unclear:

- `job-kit/profile-facts.md`: your facts. Claude uses **only** these, so it never invents experience.
- `job-kit/targets.md`: industries, companies, titles, keywords, fit rules and pay floor.
- `job-kit/applications-log.md`: the running log of every application.
- `job-kit/cv-generator/content.js`: your details as the CV generator uses them.

It makes a **test CV** for you to check. Once you're happy with it, setup is done.

You can also fill the files yourself. Copy each `*.example.*` file to the same name without `.example` and replace the `<placeholders>`.

## Daily use

Say **"run my daily job search"** (or type `/daily-job-hunt`). Claude will:

1. Search the job sites and show a shortlist table.
2. Ask which jobs to apply for. Say "apply to 1, 3 and 4", or "apply to all strong fits".
3. Make the CV and cover letter for each job in a dated folder, e.g. `DECEMBER/13th December/Applications/01 Company - Role/`.
4. Fill in each form. If the browser can't attach files, it tells you the exact file to upload.
5. Show you what it filled in and **ask before pressing Submit**.
6. Log the result and give you a summary: submitted, waiting on you, skipped, and deadlines.

## Safety rules built in

- Never submits an application without your explicit yes.
- Never types passwords, one-time codes or ID/passport numbers. You do those.
- Never creates accounts or accepts terms without asking.
- Never gets around CAPTCHAs or site security. It stops and tells you.
- Uses only facts from your files, and writes one honest line about any gap instead of stretching the truth.

## Keep your data private

Your filled-in `profile-facts.md`, `targets.md`, `applications-log.md` and `content.js` hold personal details, including your referees' phone numbers and emails. The `.gitignore` in this repo keeps them out of git. **Don't commit or publish them.**

## Files

```
skill/daily-job-hunt/SKILL.md          the skill Claude follows
job-kit/profile-facts.example.md       template: your facts
job-kit/targets.example.md             template: what you're looking for
job-kit/applications-log.example.md    template: application log
job-kit/cv-generator/                  makes CV + cover letter + email (.docx)
  content.example.js                   template: your CV content
  build.js                             fixed CV / letter layout (Times New Roman, 12 pt)
  make.js                              node make.js <jobs.json> <output-folder>
  example-jobs.json                    sample input for a test run
```

## License

MIT. See [LICENSE](LICENSE).
