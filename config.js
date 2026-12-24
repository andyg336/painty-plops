// Keep each year's forms and results separate. The 2025 site lives in /2025/.
const COMPETITION = {
  year: 2026,
  // "submissions", "voting", or "results".
  phase: "submissions",
  entriesUrl: "./entries.json",
  submissionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeVY518ohI4yi140je-RCzBGa_YS5FZNw5oAXFy7t4G5ul0bw/viewform",
  // Create a separate voting form. Paste its pre-filled URL up to the answer
  // value, e.g. https://docs.google.com/forms/d/e/FORM_ID/viewform?usp=pp_url&entry.FIELD_ID=
  votingUrlPrefix: "",
  // Publish the voting response sheet as CSV, then paste its URL here.
  // Results expect the chosen entry (e.g. "Entry 1") in the third column.
  resultsCsvUrl: "",
};
