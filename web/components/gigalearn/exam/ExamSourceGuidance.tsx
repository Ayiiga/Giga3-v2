const reports = [
  { year: 2024, href: "https://waecgh.org/wp-content/uploads/2025/05/BECE2024%20for%20School%20Candidates%20CER.pdf" },
  { year: 2025, href: "https://waecgh.org/wp-content/uploads/2025/05/BECE2025%20for%20School%20Candidate%20CER.pdf" },
];

const drills = [
  {
    subject: "English Language",
    title: "Answer a comprehension question precisely",
    prompt: "The school library normally closes at four. On Friday, it closed at two because the librarian had to attend a staff meeting. In one sentence, explain why the library closed early.",
    answer: "It closed early because the librarian had to attend a staff meeting.",
    marking: "Give yourself 1 point for identifying the staff meeting. Leave out the opening and closing times unless a question asks for them.",
  },
  {
    subject: "English Language",
    title: "Check tense and punctuation",
    prompt: "Rewrite this sentence with correct spelling, tense and punctuation: yesterday ama recieve a letter from her aunt",
    answer: "Yesterday, Ama received a letter from her aunt. The comma after Yesterday is optional here.",
    marking: "Give yourself 1 point for received and 1 point for the capital letters and final full stop.",
  },
  {
    subject: "Mathematics",
    title: "Turn a word problem into an equation",
    prompt: "A school club pays GH₵18 for delivery and GH₵7 for each notebook. The total is GH₵74. Let n be the number of notebooks. Write an equation and solve for n.",
    answer: "7n + 18 = 74. Subtracting 18 gives 7n = 56, so n = 8 notebooks.",
    marking: "Give yourself 1 point for the equation, 1 for correct working and 1 for stating 8 notebooks.",
  },
  {
    subject: "Mathematics",
    title: "Interpret a distance-time graph",
    prompt: "Use minutes on the horizontal axis and metres from the start on the vertical axis. Plot (0, 0), (4, 240) and (7, 240), then join the points with straight lines. Calculate the speed in the first four minutes and explain the horizontal section.",
    answer: "The first speed is 240 ÷ 4 = 60 m/min. From minute 4 to minute 7 the distance stays at 240 m, so the person is stationary.",
    marking: "Give yourself 1 point for correctly plotting and joining the points, 1 for 60 m/min and 1 for explaining the flat section.",
  },
  {
    subject: "Science",
    title: "Explain an observation using scientific terms",
    prompt: "Drops form on the outside of a sealed bottle of cold water. Explain where the water comes from and name the change of state.",
    answer: "Water vapour in the surrounding air cools near the bottle and changes into liquid water. This is condensation.",
    marking: "Give yourself 1 point for identifying water vapour in the surrounding air and 1 for explaining the change to liquid and naming condensation.",
  },
  {
    subject: "French",
    lang: "fr",
    title: "Employer le vocabulaire de la vie scolaire",
    prompt: "Écris deux phrases pour dire ce que tu fais à la bibliothèque et quel livre tu empruntes.",
    answer: "À la bibliothèque, je lis des bandes dessinées. J’emprunte un livre sur les animaux.",
    marking: "Accorde-toi 1 point si tu nommes une activité et 1 point si tu précises le livre. D’autres réponses correctes sont possibles.",
  },
  {
    subject: "Asante Twi",
    lang: "tw",
    title: "Fa nsɛnkyerɛnne si wɔn ananmu",
    prompt: "Kyerɛw saa nsɛm yi bio. Fa nkyerɛwde akɛse ne nsɛnkyerɛnne a ɛfata di dwuma: ama kɔɔ sukuu ɛnnɛ ɔsan baa fie awia",
    answer: "Ama kɔɔ sukuu ɛnnɛ. Ɔsan baa fie awia.",
    marking: "Fa mma abien ma wo ho sɛ wode nkyerɛwde akɛse ne nsɛnkyerɛnne a ɛfata dii dwuma.",
  },
  {
    subject: "Akuapem Twi",
    lang: "tw",
    title: "Fa nsɛnkyerɛnne a ɛfata di dwuma",
    prompt: "Kyerɛw saa nsɛm yi bio. Fa nkyerɛwde akɛse ne nsɛnkyerɛnne a ɛfata di dwuma: kofi kɔɔ gua so ɔtɔɔ borɔde",
    answer: "Kofi kɔɔ gua so. Ɔtɔɔ borɔde.",
    marking: "Fa mma abien ma wo ho sɛ wode nkyerɛwde akɛse ne nsɛnkyerɛnne a ɛfata dii dwuma.",
  },
];

const linkClass = "font-semibold text-violet-800 underline underline-offset-2";

export function BeceWrittenDrills() {
  return (
    <details className="rounded-2xl border border-violet-200 bg-white p-4">
      <summary className="cursor-pointer font-bold text-slate-950">BECE written-answer drills</summary>
      <p className="mt-2 text-sm text-slate-700">
        Try these original GigaLearn questions on paper, then compare your work with the model answer.
        The skills come from WAEC examiner feedback. Use the suggested points to mark your own work.
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        {reports.map(({ year, href }) => (
          <li key={year}><a href={href} className={linkClass}>WAEC {year} examiner report (PDF)</a></li>
        ))}
      </ul>
      <ol className="mt-4 grid gap-3 sm:grid-cols-2">
        {drills.map(({ subject, lang, title, prompt, answer, marking }) => (
          <li key={title} className="min-w-0 rounded-xl bg-slate-50 p-3 text-sm text-slate-800">
            <p className="font-semibold text-violet-800">{subject}</p>
            <div lang={lang}>
              <h4 className="mt-1 font-bold text-slate-950">{title}</h4>
              <p className="mt-2">{prompt}</p>
              <details className="mt-2">
                <summary className={`cursor-pointer ${linkClass}`}>
                  {lang === "fr" ? "Voir la réponse et le barème" : lang === "tw" ? "Hwɛ mmuae no" : "Show answer and marking guide"}
                </summary>
                <p className="mt-2">{answer}</p>
                <p className="mt-2">{marking}</p>
              </details>
            </div>
          </li>
        ))}
      </ol>
    </details>
  );
}

export function WasscePrivateResultsLinks() {
  return (
    <details className="rounded-2xl border border-violet-200 bg-white p-4">
      <summary className="cursor-pointer font-bold text-slate-950">Private WASSCE results and official notices</summary>
      <p className="mt-2 text-sm text-slate-700">
        Use WAEC Ghana to confirm when provisional results are released. Enter candidate details only on the official WAEC service.
      </p>
      <ul className="mt-3 space-y-2 text-sm">
        <li><a className={linkClass} href="https://waecgh.org/">WAEC Ghana announcements</a></li>
        <li><a className={linkClass} href="https://ghana.waecdirect.org/">Official WASSCE results checker</a></li>
        <li><a className={linkClass} href="https://irreg.waecgh.org/">WAEC irregularity notices and candidate login</a></li>
      </ul>
    </details>
  );
}
