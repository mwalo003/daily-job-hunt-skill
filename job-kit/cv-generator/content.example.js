// Copy this file to content.js and replace every <placeholder> with your own details.
// All CV, cover letter and email content comes from here. Use only true facts.

const contact = {
  name: "<Your Name>",
  location: "<City, Country>",
  phone: "<phone>",
  email: "<email>",
  linkedin: "linkedin.com/in/<your-profile>",
};

const languages = "<e.g. English (fluent), Kiswahili (fluent)>";

// [degree, institution, years]
const education = [
  ["<Degree or certificate>", "<Institution>", "<YYYY – YYYY>"],
];

// Default bullets for your two most recent roles. A job in jobs.json can
// replace them with `senior` / `regional` arrays tailored to the advert.
const currentRoleDefault = [
  "<What you do now, with a number: team size, regions, customers, targets>",
  "<A result you delivered, with a number>",
];
const previousRoleDefault = [
  "<A result from your previous role, with a number>",
];

function experience(o = {}) {
  return [
    { title: "<Current job title>", org: "<Company>", place: "<City>", dates: "<Mon YYYY> – Present", bullets: o.senior || currentRoleDefault },
    { title: "<Previous job title>", org: "<Company>", place: "<City>", dates: "<Mon YYYY> – <Mon YYYY>", bullets: o.regional || previousRoleDefault },
    // Add older roles here: { title, org, place, dates, bullets: [...] },
  ];
}

const tools = "<e.g. Microsoft Excel, PowerPoint and Word; ChatGPT and Claude for research and reporting>";

const sign = `Kind regards,\n\n${contact.name}\n${contact.phone} | ${contact.email}`;

function email(role, company, line) {
  return `Subject: Application for ${role} – ${contact.name}

Dear Hiring Team,

Please find attached my CV and cover letter for the ${role} role at ${company}.

${line}

I'm available for an interview at a time that suits you, and I can be reached on ${contact.phone}.

Kind regards,
${contact.name}
${contact.phone}
${contact.linkedin}
`;
}

// Get each referee's permission before their details go on your CV.
const referees = [
  { name: "<Referee name>", title: "<Job title>", org: "<Organisation>", email: "<email>", phone: "<phone>" },
  { name: "<Referee name>", title: "<Job title>", org: "<Organisation>", email: "<email>", phone: "<phone>" },
];

module.exports = { contact, languages, education, experience, tools, email, sign, referees };
