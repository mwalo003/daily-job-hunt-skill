// Usage: node make.js <jobs.json> <output-folder>
// jobs.json is an array of job objects. Each job needs:
//   folder, short, company, role, headline, profile, skills[], letter, emailLine
// Optional: senior[], regional[] (override experience bullets),
//           achievements[], languages, referral, companyLocation
// Facts must come only from content.js / profile-facts.md.
const fs = require("fs");
const path = require("path");
const { cv, letter, Packer } = require("./build");
const { contact, languages, email } = require("./content");

// Remove characters Windows and macOS do not allow in file names.
const safe = (s) => String(s).replace(/[<>:"/\\|?*]/g, "").trim();

(async () => {
  const [jobsFile, outDir] = process.argv.slice(2);
  if (!jobsFile || !outDir) { console.error("Usage: node make.js <jobs.json> <output-folder>"); process.exit(1); }
  const jobs = JSON.parse(fs.readFileSync(jobsFile, "utf8"));
  for (const job of jobs) {
    job.languages = job.languages || languages;
    const dir = path.join(outDir, safe(job.folder));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, safe(`${contact.name} - CV - ${job.short}.docx`)), await Packer.toBuffer(cv(job)));
    fs.writeFileSync(path.join(dir, safe(`${contact.name} - Cover Letter - ${job.short}.docx`)), await Packer.toBuffer(letter(job)));
    let em = email(job.role, job.company, job.emailLine);
    if (job.referral) em += `\n\n---\nShort LinkedIn note to a connection at ${job.company} (optional):\n\n${job.referral}\n`;
    fs.writeFileSync(path.join(dir, "Application email.txt"), em);
    console.log("made", job.folder);
  }
})();
