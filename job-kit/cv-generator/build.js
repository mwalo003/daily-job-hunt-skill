// CV and cover letter layouts. Formatting rules live here and should not change:
// Times New Roman, 12 pt body, larger headings, centred all-black header,
// Languages section, Referees at the end.
const {
  Document, Packer, Paragraph, TextRun, AlignmentType, BorderStyle, LevelFormat,
  TabStopType, ExternalHyperlink,
} = require("docx");
const { contact, education, experience, tools, sign, referees } = require("./content");

const FONT = "Times New Roman";
const ACCENT = "1F3A5F";
const GREY = "555555";
const A4 = { width: 11906, height: 16838 };
const MARGIN = { top: 1000, bottom: 1000, left: 1080, right: 1080 };
const RIGHT_TAB = A4.width - MARGIN.left - MARGIN.right;

const styles = {
  default: { document: { run: { font: FONT, size: 24 } } },
  paragraphStyles: [
    { id: "Section", name: "Section", basedOn: "Normal", run: { font: FONT, size: 26, bold: true, color: ACCENT, allCaps: true },
      paragraph: { spacing: { before: 220, after: 80 }, keepNext: true,
        border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: ACCENT, space: 2 } } } },
  ],
};
const numbering = { config: [{ reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
  style: { paragraph: { indent: { left: 340, hanging: 220 } } } }] }] };

const p = (text, opts = {}) => new Paragraph({ spacing: { after: 60 }, ...opts, children: [new TextRun({ text, ...(opts.run || {}) })] });
const bullet = (text) => new Paragraph({ numbering: { reference: "b", level: 0 }, spacing: { after: 30 }, children: [new TextRun(text)] });
const section = (t) => new Paragraph({ style: "Section", children: [new TextRun(t)] });

function header() {
  return [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 20 }, children: [new TextRun({ text: contact.name, bold: true, size: 44, color: "000000" })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 40 }, children: [new TextRun({ text: [contact.location, contact.phone, contact.email].join("  |  "), size: 22, color: "000000" })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 60 }, children: [new ExternalHyperlink({ link: "https://www." + contact.linkedin,
      children: [new TextRun({ text: contact.linkedin, size: 22, color: "000000" })] })] }),
  ];
}

function cv(job) {
  const kids = [...header()];
  kids.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 80, after: 40 }, children: [new TextRun({ text: job.headline, bold: true, size: 28, color: "000000" })] }));
  kids.push(section("Profile"), p(job.profile, { spacing: { after: 40 } }));
  if (job.achievements) { kids.push(section("Key Achievements")); job.achievements.forEach((a) => kids.push(bullet(a))); }
  kids.push(section("Key Skills"));
  for (let i = 0; i < job.skills.length; i += 2) {
    kids.push(new Paragraph({ spacing: { after: 20 }, tabStops: [{ type: TabStopType.LEFT, position: Math.round(RIGHT_TAB / 2) }],
      children: [new TextRun("•  " + job.skills[i]), ...(job.skills[i + 1] ? [new TextRun("\t•  " + job.skills[i + 1])] : [])] }));
  }
  kids.push(section("Experience"));
  for (const e of experience(job)) {
    kids.push(new Paragraph({ spacing: { before: 120, after: 0 }, keepNext: true, tabStops: [{ type: TabStopType.RIGHT, position: RIGHT_TAB }],
      children: [new TextRun({ text: e.title, bold: true }), new TextRun({ text: "\t" + e.dates, color: GREY, size: 22 })] }));
    kids.push(new Paragraph({ spacing: { after: 40 }, keepNext: true, children: [new TextRun({ text: `${e.org}, ${e.place}`, italics: true, color: GREY, size: 22 })] }));
    e.bullets.forEach((b) => kids.push(bullet(b)));
  }
  kids.push(section("Education"));
  for (const [deg, school, yrs] of education) {
    kids.push(new Paragraph({ spacing: { after: 30 }, tabStops: [{ type: TabStopType.RIGHT, position: RIGHT_TAB }],
      children: [new TextRun({ text: deg, bold: true }), new TextRun({ text: ", " + school }), new TextRun({ text: "\t" + yrs, color: GREY, size: 22 })] }));
  }
  if (tools) { kids.push(section("Tools")); kids.push(p(tools)); }
  if (job.languages) { kids.push(section("Languages")); kids.push(p(job.languages)); }
  kids.push(section("Referees"));
  for (const r of referees) {
    kids.push(new Paragraph({ spacing: { before: 80, after: 0 }, keepNext: true, children: [new TextRun({ text: r.name, bold: true })] }));
    kids.push(new Paragraph({ spacing: { after: 0 }, keepNext: true, children: [new TextRun(`${r.title}, ${r.org}`)] }));
    kids.push(new Paragraph({ spacing: { after: 60 }, children: [new TextRun(`Phone: ${r.phone}  |  Email: ${r.email}`)] }));
  }
  return new Document({ styles, numbering, sections: [{ properties: { page: { size: A4, margin: MARGIN } }, children: kids }] });
}

function letter(job) {
  const kids = [...header()];
  kids.push(new Paragraph({ spacing: { before: 200, after: 200 }, children: [new TextRun(new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }))] }));
  kids.push(p("The Hiring Manager", { spacing: { after: 0 } }), p(job.company, { spacing: { after: 0 } }), p(job.companyLocation || contact.location, { spacing: { after: 200 } }));
  kids.push(new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: "Re: " + job.role, bold: true })] }));
  kids.push(p("Dear Hiring Manager,", { spacing: { after: 160 } }));
  job.letter.split(/\n\n+/).forEach((para) => kids.push(p(para, { spacing: { after: 160, line: 276 } })));
  sign.split("\n").forEach((l) => kids.push(p(l, { spacing: { after: 0 } })));
  return new Document({ styles, numbering, sections: [{ properties: { page: { size: A4, margin: { ...MARGIN, top: 1100 } } }, children: kids }] });
}

module.exports = { cv, letter, Packer };
