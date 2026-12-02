export const RESOURCE_SUBJECTS = [
  "Integrated Science", "Computing", "Mathematics", "STEM Education", "Visual Arts",
  "Biology", "Chemistry", "Physics", "Agricultural Science", "Career Technology",
  "Technical and Vocational Education", "Home Economics", "Geography",
  "Music and Performing Arts", "English Language", "Social Studies",
  "Religious and Moral Education", "Ghanaian Language", "French", "Arabic", "Physical Education and Health",
  "History", "Economics", "Business Studies", "Robotics", "Government", "Financial Accounting",
  "Literature-in-English", "Elective Mathematics",
] as const;

type Subject = (typeof RESOURCE_SUBJECTS)[number];
type Part = readonly [label: string, example: string, explanation: string];
export const NACCA_JHS = "https://nacca.gov.gh/common-core-programme-ccp/";
export const NACCA_SHS = "https://nacca.gov.gh/secondary-education-curriculum/";
export const WAEC_BECE = "https://waecgh.org/bece-guidelines-scheme-and-structure/";
export const WAEC_WASSCE = "https://waecgh.org/home/wassce-school/";

export type CurriculumAid = {
  slug: string;
  subject: Subject;
  level: "jhs" | "shs";
  title: string;
  topic: string;
  format: "Worked example" | "Labelling guide" | "Process guide" | "Field guide";
  parts: readonly Part[];
  prompt: string;
  answer: string;
  language?: string;
  exam?: "BECE" | "WASSCE";
};

function aid(slug: string, subject: Subject, level: CurriculumAid["level"], title: string,
  topic: string, format: CurriculumAid["format"], parts: readonly Part[], prompt: string,
  answer: string, exam?: CurriculumAid["exam"], language?: string): CurriculumAid {
  return { slug, subject, level, title, topic, format, parts, prompt, answer, exam, language };
}

export const curriculumAids: readonly CurriculumAid[] = [
  aid("ratio-market", "Mathematics", "jhs", "Ratio at the market", "Number · Ratios and proportion", "Worked example", [
    ["First quantity", "8 oranges", "Write the quantity named first on the left."],
    ["Second quantity", "12 mangoes", "Use the same order in the ratio."],
    ["Common factor", "8 ÷ 4 and 12 ÷ 4", "Divide both terms by their highest common factor."],
    ["Simplest ratio", "2 : 3", "For every two oranges, there are three mangoes."],
  ], "Simplify the ratio of 15 exercise books to 20 pencils.", "3 : 4. Divide both terms by 5.", "BECE"),
  aid("argument-paragraph", "English Language", "jhs", "Build an argument paragraph", "Writing · Argumentative writing", "Worked example", [
    ["Claim", "Our school should harvest rainwater.", "State one clear position."],
    ["Reason", "Stored rainwater can supply the school garden.", "Explain how the proposal would help."],
    ["Supporting detail", "A covered tank can supply water between rainy days.", "Add a concrete detail that supports the reason."],
    ["Closing sentence", "A rainwater tank would help the garden during dry spells.", "Connect back to the claim."],
  ], "Which sentence states the position that the other sentences support?", "The claim in the first sentence.", "BECE"),
  aid("ipc-keyboard", "Computing", "jhs", "From keypress to screen", "Computing systems · Input, processing and output", "Process guide", [
    ["Input", "Keyboard", "The key supplies data to the computer."],
    ["Processing", "Processor", "It executes instructions that interpret the keypress."],
    ["Output", "Monitor", "The display shows the resulting character."],
    ["Storage", "Saved file", "Saving keeps the text for later use."],
  ], "When you read the character on the monitor, which stage is happening?", "Output. The monitor presents information to the user.", "BECE"),
  aid("settlement-services", "Social Studies", "jhs", "Community sanitation roles", "Environment · Environmental sanitation", "Process guide", [
    ["Household", "Sort and contain waste", "Use suitable containers and avoid littering."],
    ["Collection", "Approved collection service", "Moves waste from homes or collection points to a managed facility."],
    ["Local authority", "District or municipal assembly", "Organises and enforces local sanitation services and rules."],
    ["Community", "Report an overflowing public bin", "Explain where the issue is and follow up through the local channel."],
  ], "What can learners do when a public waste container is overflowing?", "Tell a responsible adult or report its location through the local sanitation channel.", "BECE"),
  aid("twi-sentences", "Ghanaian Language", "jhs", "Asante Twi · Akyia ne mmuae", "Kasa · Akyia", "Worked example", [
    ["Anɔpa", "Maakye.", "Sɛ ɛyɛ anɔpa a, wubetumi de saa asɛm yi akyia obi."],
    ["Awia", "Maaha.", "Sɛ ɛyɛ awia a, wubetumi de saa asɛm yi akyia obi."],
    ["Anwummere", "Maadwo.", "Sɛ ɛyɛ anwummere a, wubetumi de saa asɛm yi akyia obi."],
  ], "Sɛ ɛyɛ anwummere a, wobɛkyia dɛn?", "Maadwo.", "BECE", "tw"),
  aid("french-introduction", "French", "jhs", "Se présenter", "Communication orale · Présentations", "Worked example", [
    ["Salutation", "Bonjour !", "Pour saluer quelqu’un."],
    ["Prénom", "Je m’appelle Ama.", "Pour donner son prénom."],
    ["Lieu de résidence", "J’habite à Kumasi.", "Pour dire où l’on habite."],
    ["Question", "Comment t’appelles-tu ?", "Pour demander le prénom de quelqu’un."],
  ], "Que dis-tu pour indiquer où tu habites ?", "J’habite à…, suivi du nom de ta ville ou de ton village.", "BECE", "fr"),
  aid("arabic-greetings", "Arabic", "jhs", "Greeting and introducing yourself", "Oral language · Greetings and introductions", "Worked example", [
    ["Greeting", "السَّلَامُ عَلَيْكُمْ", "Say “peace be upon you” as a greeting."],
    ["Reply", "وَعَلَيْكُمُ السَّلَامُ", "Return the greeting."],
    ["Introduction", "اسْمِي أَمِينَةُ", "Say “My name is Amina.”"],
  ], "Which expression replies to السَّلَامُ عَلَيْكُمْ?", "وَعَلَيْكُمُ السَّلَامُ", "BECE"),
  aid("rme-honesty", "Religious and Moral Education", "jhs", "Honesty in an everyday decision", "Moral life · Responsible behaviour", "Process guide", [
    ["Situation", "You find someone else’s exercise book.", "Identify what has happened and who might be affected."],
    ["Choice", "Hand the book to the teacher.", "Return something that belongs to another person."],
    ["Value", "Honesty and responsibility", "Explain why the choice respects the owner."],
  ], "How can you respond honestly if someone gives you too much change?", "Tell the person and return the extra amount.", "BECE"),
  aid("design-pattern", "Visual Arts", "jhs", "The anatomy of a repeat pattern", "Creative Art and Design · Design and pattern", "Labelling guide", [
    ["Motif", "▲", "A shape or form that is repeated."],
    ["Repeat unit", "▲ ●", "The smallest group that repeats in this design."],
    ["Arrangement", "▲ ● ▲ ● ▲ ●", "The repeat unit is arranged at equal intervals."],
    ["Variation", "▲ ● / ● ▲", "Changing the order creates a new visual rhythm."],
  ], "What repeats in ▲ ■ ● ▲ ■ ●?", "The unit ▲ ■ ●.", "BECE"),
  aid("music-beat", "Music and Performing Arts", "jhs", "Count the beat and read the rhythm", "Creative Art and Design · Performing arts and rhythm", "Worked example", [
    ["Pulse", "1   2   3   4", "Tap at a steady rate as you count."],
    ["Crotchet", "♩", "In this example the crotchet lasts one beat."],
    ["Paired quavers", "♫", "Clap two equally spaced sounds in one beat."],
    ["Crotchet rest", "𝄽", "Keep counting during a one-beat silence."],
  ], "Clap ♩ ♫ ♩ 𝄽 while tapping four beats. How many claps do you hear?", "Four claps. The second beat has two claps and the fourth beat is silent.", "BECE"),
  aid("fitness-session", "Physical Education and Health", "jhs", "Recognise the parts of a fitness session", "Physical activity · Fitness and movement", "Process guide", [
    ["Warm-up", "Easy walking and gentle movement", "Start with low-intensity activity."],
    ["Main activity", "Teacher-led relay", "Practise the skill or movement planned for the session."],
    ["Cool-down", "Slower walking", "Reduce the intensity gradually."],
  ], "Where should the easy walking go before a teacher-led relay?", "In the warm-up. It prepares you for the main activity."),
  aid("measuring-workpiece", "Career Technology", "jhs", "Read a ruler and mark a workpiece", "Tools and equipment · Measuring and marking out", "Process guide", [
    ["Reference edge", "Straight edge of the workpiece", "Take each measurement from the same reference."],
    ["Zero mark", "0 mm", "Align zero with the starting point, not the end of the ruler."],
    ["Marking point", "45 mm", "Make one fine mark at the measured position."],
    ["Square line", "90° to the reference edge", "Use a try square to carry the measurement across."],
  ], "If the edge starts at the 10 mm mark and ends at 55 mm, what is the measured length?", "45 mm. Subtract the starting reading from the ending reading.", "BECE"),
  aid("fair-test", "STEM Education", "jhs", "Set up a fair paper-bridge test", "Science and design · Testing a design", "Process guide", [
    ["Independent variable", "Flat or folded paper", "Choose the one factor to change."],
    ["Dependent variable", "Number of identical counters held", "Record the outcome you measure."],
    ["Control variables", "Sheet size, gap, counter size and placement", "Keep these factors the same for both designs."],
    ["Comparison", "Repeat both trials", "Compare results without changing the test conditions."],
  ], "Why should both bridges cross the same gap?", "Changing the gap could affect how many counters each bridge holds."),
  aid("science-circuit", "Integrated Science", "jhs", "Trace a complete electric circuit", "Forces and energy · Electricity and electronics", "Labelling guide", [
    ["Source", "Low-voltage cell", "Provides a potential difference."],
    ["Control", "Switch", "Opens or closes the conducting path."],
    ["Load", "Lamp", "Transfers electrical energy into light and heat."],
    ["Path", "Connecting wires", "Join the parts into a complete loop when the switch is closed."],
  ], "The lamp goes out when the switch opens. Why?", "The switch breaks the conducting loop and the current stops.", "BECE"),
  aid("flower-parts", "Biology", "shs", "Parts of a flowering plant’s flower", "Plant biology · Reproduction in flowering plants", "Labelling guide", [
    ["Anther", "End of the stamen", "Produces pollen."],
    ["Stigma", "Tip of the carpel", "Receives pollen."],
    ["Ovary", "Base of the carpel", "Contains ovules."],
    ["Petal", "Outside the reproductive organs", "Often helps attract pollinators."],
  ], "Which part receives pollen during pollination?", "The stigma.", "WASSCE"),
  aid("neutralisation", "Chemistry", "shs", "Read an acid–base equation", "Acids, bases and salts · Neutralisation", "Worked example", [
    ["Acid", "HCl(aq)", "Hydrochloric acid supplies hydrogen ions in solution."],
    ["Base", "NaOH(aq)", "Sodium hydroxide supplies hydroxide ions."],
    ["Products", "NaCl(aq) + H₂O(l)", "Sodium chloride remains in solution, and water forms."],
    ["Net ionic equation", "H⁺(aq) + OH⁻(aq) → H₂O(l)", "Show only the species that change in this reaction."],
  ], "Which two ions combine to form water?", "Hydrogen and hydroxide ions.", "WASSCE"),
  aid("motion-graph", "Physics", "shs", "Read a distance–time graph", "Mechanics · Motion", "Worked example", [
    ["Horizontal axis", "Time, t (s)", "Read time from left to right."],
    ["Vertical axis", "Distance travelled, d (m)", "Read total distance from the origin upward."],
    ["Two plotted points", "(0 s, 0 m) and (4 s, 12 m)", "A straight segment between these points represents steady speed."],
    ["Gradient", "12 m ÷ 4 s = 3 m/s", "Divide the change in distance by the elapsed time."],
  ], "What does a horizontal stretch of this distance–time graph mean?", "The object is stationary because its distance travelled does not increase.", "WASSCE"),
  aid("soil-horizons", "Agricultural Science", "shs", "Read a soil profile", "Soil science · Soil horizons", "Field guide", [
    ["A horizon", "Topsoil", "Mineral soil mixed with organic matter, where many roots are found."],
    ["B horizon", "Subsoil", "May accumulate clay or minerals from higher layers."],
    ["C horizon", "Weathered parent material", "Contains less developed soil and rock fragments."],
  ], "Which of these three layers usually contains the most organic matter?", "The A horizon. Profiles vary, and some soils have a separate organic layer above it.", "WASSCE"),
  aid("orthographic-views", "Technical and Vocational Education", "shs", "Read an orthographic drawing", "Design Communication Technology · Orthographic projection", "Labelling guide", [
    ["Front elevation", "Width × height", "Shows the object as seen from the front."],
    ["Plan", "Width × depth", "Shows the object as seen from above."],
    ["Side elevation", "Depth × height", "Shows the object as seen from one side."],
    ["Dimensions", "80 mm × 40 mm × 30 mm", "State lengths in millimetres. Placement of views follows the specified projection convention."],
  ], "Which view shows depth and height together?", "The side elevation."),
  aid("stitching-sample", "Home Economics", "shs", "Read the parts of a plain seam", "Clothing and Textiles · Sewing processes", "Labelling guide", [
    ["Right sides", "Fabric faces placed together", "These faces will be outside when the seam is opened."],
    ["Stitching line", "The sewn line", "It joins the fabric layers."],
    ["Seam allowance", "Space between stitching and raw edge", "Use the allowance specified by the pattern or teacher."],
    ["Raw edge", "Cut edge of the fabric", "Use a suitable finish to reduce fraying."],
  ], "Where do you measure the seam allowance?", "From the stitching line to the cut edge.", "WASSCE"),
  aid("map-elements", "Geography", "shs", "Read the parts of a map", "Map work · Direction, scale and symbols", "Field guide", [
    ["Title", "School grounds", "Identifies the area and purpose of the map."],
    ["Key", "Blue line = stream", "Explains what each symbol stands for."],
    ["North arrow", "N ↑", "Gives a reference for direction."],
    ["Scale", "1 : 10,000", "One centimetre on this map represents 100 metres on the ground."],
  ], "What ground distance is represented by 3 cm on this map?", "300 metres, using the stated scale.", "WASSCE"),
  aid("linear-equation", "Mathematics", "shs", "Label the terms in a linear equation", "Algebra · Linear equations in one variable", "Worked example", [
    ["Equation", "3x − 5 = 10", "Both sides represent the same value."],
    ["Variable and coefficient", "x and 3", "The coefficient multiplies the unknown."],
    ["Inverse operation", "3x = 15", "Add five to both sides."],
    ["Solution", "x = 5", "Divide both sides by three. Substitute five to check."],
  ], "What is x if 4x − 3 = 13?", "x = 4. Add three to both sides, then divide by four.", "WASSCE"),
  aid("summary-evidence", "English Language", "shs", "Extract a main point for a summary", "Reading and writing · Summary", "Worked example", [
    ["Source statement", "The school's garden supplies vegetables and gives pupils a place to practise planting.", "Identify the two benefits in the source."],
    ["Point 1", "The garden provides vegetables.", "Keep the point clear and concise."],
    ["Point 2", "Pupils practise planting in the garden.", "Express the second benefit in a complete sentence."],
  ], "If the question asks for a learning benefit only, which point should you use?", "Pupils practise planting in the garden.", "WASSCE"),
  aid("civic-participation", "Social Studies", "shs", "From community concern to civic action", "Governance · Citizenship and participation", "Process guide", [
    ["Issue", "A damaged footbridge", "Describe the risk and identify who uses the bridge."],
    ["Evidence", "Location and observations", "Gather facts from a safe position."],
    ["Participation", "Report the concern to the assembly", "Choose a responsible civic channel."],
    ["Follow-up", "Ask for updates and share verified information", "Track the response without spreading rumours."],
  ], "Why include the location in the report?", "It helps the responsible authority identify the bridge and investigate.", "WASSCE"),
  aid("historical-evidence", "History", "shs", "Read a source like a historian", "Historical enquiry · Sources of evidence", "Process guide", [
    ["Primary source", "A photograph taken at the event", "It offers direct evidence of what was within the camera’s view."],
    ["Secondary source", "A later book analysing the event", "The author interprets what happened using evidence."],
    ["Context", "Date, creator and purpose", "Ask who produced the source, when and why."],
    ["Corroboration", "An independent account", "Compare sources before accepting a conclusion."],
  ], "Is a textbook written decades later generally a primary or secondary source for the event it describes?", "A secondary source. It analyses the event after it happened.", "WASSCE"),
  aid("opportunity-cost", "Economics", "shs", "Identify the opportunity cost of a choice", "Basic economic concepts · Scarcity and choice", "Worked example", [
    ["Scarce resource", "GH₵40", "The budget cannot pay for all the options."],
    ["Chosen option", "Buy a revision book", "This is the option the learner values most."],
    ["Next best alternative", "Buy a geometry set", "This is the most valued option the learner gives up."],
    ["Opportunity cost", "The benefit of having the geometry set", "State the benefit forgone from the next best alternative."],
  ], "If Ama chooses to study instead of attending the football match she next prefers, what is her opportunity cost?", "The enjoyment or other benefit she would have gained by attending the match.", "WASSCE"),
  aid("business-break-even", "Business Studies", "shs", "Work out a simple break-even point", "Enterprise · Costs and revenue", "Worked example", [
    ["Fixed cost", "GH₵60", "This stays the same within the sales range in this example."],
    ["Selling price", "GH₵8 per item", "This is the revenue for each item sold."],
    ["Variable cost", "GH₵5 per item", "Each additional item costs this much to make."],
    ["Break-even sales", "60 ÷ (8 − 5) = 20 items", "At 20 items, total revenue equals total cost."],
  ], "What is the contribution per item?", "GH₵3. Subtract the variable cost per item from the selling price.", "WASSCE"),
  aid("robotics-feedback", "Robotics", "shs", "Trace a robot’s control loop", "Computing and technology · Sensors and actuators", "Process guide", [
    ["Sensor", "Reflectance sensor", "Measures reflected light from the floor."],
    ["Controller", "Microcontroller", "Uses the readings to decide how to adjust direction."],
    ["Actuator", "Wheel motors", "Change the robot’s motion when the controller sends commands."],
    ["Feedback", "Next sensor reading", "The robot checks its new position and corrects again."],
  ], "Which part changes the movement of a line-following robot?", "The wheel motors. They are its actuators."),
  aid("government-powers", "Government", "shs", "Distinguish the branches of government", "Institutions of government · Separation of powers", "Labelling guide", [
    ["Legislature", "Parliament", "Debates and makes laws within the constitutional framework."],
    ["Executive", "President and executive administration", "Implements laws and carries out public policy."],
    ["Judiciary", "Courts", "Interprets and applies law to decide cases."],
    ["Checks and balances", "Legislative scrutiny", "One branch can hold another accountable through powers the Constitution permits."],
  ], "Which branch decides a dispute about how a law applies in a court case?", "The judiciary.", "WASSCE"),
  aid("double-entry", "Financial Accounting", "shs", "Label the two sides of a cash transaction", "Bookkeeping · Double-entry principle", "Worked example", [
    ["Transaction", "Owner introduces GH₵500 cash", "The business receives cash from its owner."],
    ["Debit", "Cash account · GH₵500", "Cash is an asset. Its increase is recorded as a debit."],
    ["Credit", "Capital account · GH₵500", "Owner’s equity increases and is recorded as a credit."],
    ["Check", "GH₵500 debit = GH₵500 credit", "A journal entry has equal debit and credit totals."],
  ], "Which account is debited when the owner brings cash into the business?", "The cash account.", "WASSCE"),
  aid("poetry-voice", "Literature-in-English", "shs", "Label the techniques in a short poem", "Poetry · Voice, imagery and figurative language", "Worked example", [
    ["Original line", "I heard the market wake before the sun.", "Read the line aloud and notice what it evokes."],
    ["Speaker", "I", "The voice in the poem describes what it hears."],
    ["Sound imagery", "heard the market", "The phrase invites the reader to imagine the sound of early trading."],
    ["Personification", "the market wake", "An ordinary place is given the human action of waking."],
  ], "Does the speaker have to be the poet?", "No. The speaker is the voice in the poem and can be fictional.", "WASSCE"),
  aid("quadratic-factors", "Elective Mathematics", "shs", "Factorise and solve a quadratic equation", "Additional Mathematics · Quadratic equations", "Worked example", [
    ["Standard form", "x² − 5x + 6 = 0", "The highest power of the variable is two."],
    ["Factors", "(x − 2)(x − 3)", "The constants multiply to +6 and add to −5."],
    ["Zero-product rule", "x − 2 = 0 or x − 3 = 0", "At least one factor must be zero if their product is zero."],
    ["Roots", "x = 2 or x = 3", "Check each solution by substituting it in the original equation."],
  ], "What are the roots of x² − 7x + 12 = 0?", "3 and 4, from (x − 3)(x − 4) = 0.", "WASSCE"),

];

const jhsCurriculumPath = "https://nacca.gov.gh/wp-content/uploads/2023/06/";
const jhsDocuments: Partial<Record<Subject, string>> = {
  "Integrated Science": "SCIENCE.pdf",
  Mathematics: "MATHEMATICS.pdf",
  "English Language": "ENGLISH-LANGUAGE.pdf",
  Computing: "COMPUTING.pdf",
  "Ghanaian Language": "GHANAIAN-LANGUAGE.pdf",
  French: "FRENCH-LANGUAGE.pdf",
  Arabic: "ARABIC.pdf",
  "Religious and Moral Education": "Religious-and-Moral-Education.pdf",
  "Physical Education and Health": "PHYSICAL-EDUCATION-AND-HEALTH.pdf",
  "Visual Arts": "CREATIVE-ARTS-AND-DESIGN.pdf",
  "Music and Performing Arts": "CREATIVE-ARTS-AND-DESIGN.pdf",
  "Career Technology": "Career-Technology-k-9-3rd-Aug.08.2021.pdf",
  "STEM Education": "SCIENCE.pdf",
};

export function curriculumAidReference(aid: Pick<CurriculumAid, "level" | "subject">) {
  if (aid.level === "jhs") {
    if (aid.subject === "Social Studies") return "https://nacca.gov.gh/wp-content/uploads/2026/09/Social-Studies.pdf";
    const file = jhsDocuments[aid.subject];
    return file ? jhsCurriculumPath + file : NACCA_JHS;
  }
  if (aid.subject === "History") return "https://nacca.gov.gh/wp-content/uploads/2025/04/History-Curriculum.pdf#page=66";
  if (aid.subject === "Biology") return "https://nacca.gov.gh/wp-content/uploads/2025/04/Biology-Curriculum.pdf";
  return NACCA_SHS;
}

export function filterCurriculumAids(search: string, subject: string, level: string) {
  const terms = search.trim().toLowerCase().split(/\s+/);
  return curriculumAids.filter(aid =>
    (subject === "all" || aid.subject === subject) &&
    (level === "all" || aid.level === level) &&
    terms.every(term => [aid.title, aid.topic, aid.subject, ...aid.parts.flat()]
      .some(text => text.toLowerCase().includes(term))),
  );
}
