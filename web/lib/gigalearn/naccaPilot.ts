/** Original practice items mapped to inspected NaCCA curriculum pages.
 * This is a limited coverage pilot, not an official or approved examination.
 */
export const naccaPilotStandards = {
  number: { level: "Basic 7", subject: "Mathematics", strand: "Number", subStrand: "Number and Numeration Systems", standard: "B7.1.1.1", indicator: "B7.1.1.1.1", objective: "Represent large quantities using base-ten models.", source: "https://nacca.gov.gh/wp-content/uploads/2022/10/MATHEMATICS-CCP-B7-B9.pdf#page=32", edition: "2020" },
  sound: { level: "Basic 1", subject: "English Language", strand: "Reading", subStrand: "Phonics", standard: "B1.2.2.1", indicator: "B1.2.2.1.2", objective: "Recognise letter sounds; practise saying them with a teacher.", source: "https://nacca.gov.gh/wp-content/uploads/2019/04/ENGLISH-LOWER-PRIMARY-B1-B3.pdf#page=41", edition: "2019" },
  alphabet: { level: "Basic 1", subject: "English Language", strand: "Reading", subStrand: "Phonics", standard: "B1.2.2.1", indicator: "B1.2.2.1.1", objective: "Recognise the sequence of letters in the alphabet.", source: "https://nacca.gov.gh/wp-content/uploads/2019/04/ENGLISH-LOWER-PRIMARY-B1-B3.pdf#page=41", edition: "2019" },
  water: {"level":"Basic 7","subject":"Science","strand":"Cycles","subStrand":"Earth Science","standard":"B7.2.1.1","indicator":"B7.2.1.1.1","objective":"Explain how water circulates through recurring natural processes.","source":"https://nacca.gov.gh/wp-content/uploads/2023/06/SCIENCE.pdf#page=44","edition":"2020 (copyright 2021)"},
  mixtures: {"level":"Basic 8","subject":"Science","strand":"Diversity of Matter","subStrand":"Materials","standard":"B8.1.1.1","indicator":"B8.1.1.1.1","objective":"Distinguish mixtures using their observable properties.","source":"https://nacca.gov.gh/wp-content/uploads/2023/06/SCIENCE.pdf#page=89","edition":"2020 (copyright 2021)"},
  grasshopper: {"level":"Basic 9","subject":"Science","strand":"Cycles","subStrand":"Life Cycle of Organisms","standard":"B9.2.2.1","indicator":"B9.2.2.1.1","objective":"Explain the stages and characteristics of incomplete metamorphosis in grasshoppers.","source":"https://nacca.gov.gh/wp-content/uploads/2023/06/SCIENCE.pdf#page=131","edition":"2020 (copyright 2021)"},
  summary7: {"level":"Basic 7","subject":"English Language","strand":"Reading","subStrand":"Summarising","standard":"B7.2.2.1","indicator":"B7.2.2.1.1","objective":"Select the key ideas and concise summaries of texts.","source":"https://nacca.gov.gh/wp-content/uploads/2023/06/ENGLISH-LANGUAGE.pdf#page=47","edition":"2020 (copyright 2021)"},
  summary8: {"level":"Basic 8","subject":"English Language","strand":"Reading","subStrand":"Summarising","standard":"B8.2.2.1","indicator":"B8.2.2.1.1","objective":"Identify central ideas and relevant supporting details.","source":"https://nacca.gov.gh/wp-content/uploads/2023/06/ENGLISH-LANGUAGE.pdf#page=85","edition":"2020 (copyright 2021)"},
  reading9: {"level":"Basic 9","subject":"English Language","strand":"Reading","subStrand":"Comprehension","standard":"B9.2.1.2","indicator":"B9.2.1.2.5","objective":"Interpret passages and answer comprehension questions requiring inference.","source":"https://nacca.gov.gh/wp-content/uploads/2023/06/ENGLISH-LANGUAGE.pdf#page=114","edition":"2020 (copyright 2021)"},
} as const;

export type PilotKey = keyof typeof naccaPilotStandards;
export type PilotItem = { id: string; mapping: PilotKey; difficulty: 1 | 2 | 3; stem: string; options: readonly string[]; answer: number; explanation: string; audio?: string };
const item = (id: string, mapping: PilotKey, difficulty: 1|2|3, stem: string, options: string[], answer: number, explanation: string, audio?: string): PilotItem =>
  ({ id, mapping, difficulty, stem, options, answer, explanation, ...(audio ? { audio } : {}) });

export const naccaPilotItems: readonly PilotItem[] = [
  item("num-1","number",1,"A model block represents 100 million. What do 12 blocks represent?",["120 million","1.2 billion","12 billion","1.02 billion"],1,"12 × 100 million = 1,200 million, or 1.2 billion."),
  item("num-2","number",1,"A block represents 100 million. How many blocks model 1.4 billion?",["14","140","4","10"],0,"1,400 million ÷ 100 million = 14."),
  item("num-3","number",2,"A large block represents 100 million and a flat represents 10 million. What do 15 blocks and 3 flats model?",["1.35 billion","1.503 billion","1.53 billion","1.8 billion"],2,"15 × 100 million + 3 × 10 million = 1,530 million."),
  item("num-4","number",2,"A block represents 100 million and a rod represents 1 million. Which model gives 1,207 million?",["12 blocks and 70 rods","10 blocks and 27 rods","2 blocks and 7 rods","12 blocks and 7 rods"],3,"12 × 100 + 7 × 1 = 1,207 million."),
  item("num-5","number",3,"A block is 100 million and a flat is 10 million. Exchange 127 flats for the greatest possible number of whole blocks. What remains?",["12 blocks and 7 flats","13 blocks and 7 flats","11 blocks and 17 flats","127 blocks"],0,"Ten flats equal one block; 127 flats equal 12 blocks and 7 flats."),
  item("num-6","number",3,"A block represents 100 million and a flat 10 million. A model of 1.68 billion has 15 blocks. How many flats complete it?",["8","16","18","68"],2,"1,680 million − 1,500 million = 180 million; divide by 10 million."),
  item("sound-1","sound",1,"Which letter represents the first sound in mango?",["s","m","t"],1,"Mango begins with the sound commonly written m. Say it with a partner.","mango"),
  item("sound-2","sound",1,"Which letter represents the first sound in sun?",["s","p","n"],0,"Sun begins with the sound commonly written s. Say it with a partner.","sun"),
  item("sound-3","sound",1,"Which letter represents the first sound in pen?",["t","m","p"],2,"Pen begins with the sound commonly written p. Say it with a partner.","pen"),
  item("alpha-1","alphabet",1,"Which letter comes after B?",["D","A","C"],2,"A, B, C, D. C follows B."),
  item("alpha-2","alphabet",1,"Complete the sequence: M, N, __.",["O","L","P"],0,"M, N, O, P. O follows N."),
  item("alpha-3","alphabet",1,"Which letter comes before T?",["U","S","V"],1,"R, S, T, U. S comes before T."),
  item("water-1","water",1,"Which process turns water from a pond into water vapour?",["Condensation","Evaporation","Precipitation","Freezing"],1,"Evaporation changes liquid water into vapour."),
  item("water-2","water",2,"Water vapour rises and cools. Which process forms the tiny liquid droplets in clouds?",["Transpiration","Melting","Condensation","Infiltration"],2,"Cooling water vapour can condense into tiny droplets."),
  item("water-3","water",3,"After rain falls on a hillside, some water flows into a river. Which sequence can return that water to the hillside as rain?",["Evaporation, condensation, precipitation","Condensation, freezing, infiltration","Precipitation, melting, freezing","Infiltration, precipitation, condensation"],0,"River water may evaporate, condense into clouds and return as precipitation."),
  item("mixtures-1","mixtures",1,"Which sample is a homogeneous mixture when completely dissolved?",["Sand and gravel","Oil and water","Salt and water","Rice and beans"],2,"Dissolved salt forms a solution with uniform composition."),
  item("mixtures-2","mixtures",2,"In a solution made by dissolving a small quantity of sugar in water, what is the solvent?",["Sugar","Water","Sugar crystals","Air"],1,"Water is the solvent; sugar is the solute."),
  item("mixtures-3","mixtures",3,"A learner stirs fine soil into water. The liquid looks cloudy and particles settle after standing. What best describes this mixture?",["Pure liquid","Homogeneous solution","Pure solid","Suspension"],3,"A suspension contains dispersed particles that can settle over time."),
  item("grass-1","grasshopper",1,"Which stage follows the egg in a grasshopper's life cycle?",["Pupa","Adult","Nymph","Maggot"],2,"A grasshopper hatches as a nymph."),
  item("grass-2","grasshopper",2,"Why does a growing grasshopper nymph shed its outer covering?",["To allow its body to grow","To change into a pupa","To become an egg","To stop feeding permanently"],0,"The rigid exoskeleton must be shed during growth."),
  item("grass-3","grasshopper",3,"Which observation distinguishes grasshopper development from housefly development?",["Both hatch from eggs","Both eventually reproduce","Both feed during development","Grasshoppers develop without a pupal stage"],3,"Grasshoppers undergo incomplete metamorphosis: egg, nymph, adult."),
  item("sum7-1","summary7",1,"Read: The pupils planted trees near their classrooms. They watered them every morning to provide shade in the future. Which is the best summary?",["Pupils planted and cared for trees for future shade.","Pupils watered their classrooms.","Trees provided no shade.","Pupils studied only in the mornings."],0,"The summary preserves the central action and its purpose."),
  item("sum7-2","summary7",2,"Read: The school repaired leaking taps, fitted water-saving devices and asked pupils to report leaks. Which sentence captures the main idea?",["Pupils bought new taps.","The school closed its water supply.","The school took steps to reduce water waste.","Water was supplied only to teachers."],2,"All three actions support reducing waste."),
  item("sum7-3","summary7",3,"Read: The library began lending books on Fridays. Learners who lived far away could take them home and return them on Monday. Reading participation improved. Which summary keeps the key cause and result?",["Books were returned every Monday.","Weekend borrowing helped more learners take part in reading.","All learners lived far from school.","The library was open only on Fridays."],1,"The summary connects weekend access with increased reading participation."),
  item("sum8-1","summary8",1,"Read: Ama sorts plastic bottles from other waste. Her classmates collect paper separately. Both groups send the materials for recycling. What is the central idea?",["Ama dislikes paper.","Classmates buy bottles.","Recycling requires buying new materials.","Learners separate waste for recycling."],3,"The separate actions support one shared recycling effort."),
  item("sum8-2","summary8",2,"Read: The school garden helps learners understand food production. They measure seedlings each week and record changes. Which detail supports the central idea?",["They measure and record plant growth.","They paint classroom walls.","They buy new shoes.","They change their school uniform."],0,"Measuring growth provides evidence of how plants develop."),
  item("sum8-3","summary8",3,"Read: A community library extended its opening hours. Workers could visit after work, and students had extra time to study. The librarian wore a blue shirt at the launch. Which detail should be omitted from an objective summary of the benefits?",["Workers gained access after work.","Students gained study time.","The librarian wore a blue shirt.","Opening hours were extended."],2,"The shirt colour is unrelated to the benefits of longer opening hours."),
  item("read9-1","reading9",1,"Read: Kojo carried an umbrella even though the morning was sunny. Dark clouds were visible beyond the hill. Why did he probably carry it?",["He wanted to repair it.","He expected possible rain.","He planned to sell the hill.","He had already lost it."],1,"The distant dark clouds suggest that rain might arrive."),
  item("read9-2","reading9",2,"Read: After the debate, Esi thanked her opponent and asked to borrow the article he had cited. What does this suggest about Esi?",["She refused to hear other views.","She had forgotten the debate.","She wanted to cancel the debate.","She was willing to learn from another viewpoint."],3,"Her request for the source suggests interest in understanding his evidence."),
  item("read9-3","reading9",3,"Read: A farmer tried two irrigation methods on equal plots. One plot received more water but produced fewer tomatoes. He recorded the results rather than immediately buying more equipment. What is the strongest inference?",["He recognised that more water does not necessarily improve yield.","He proved water always harms tomatoes.","He planned to stop growing food.","He knew equipment never affects yields."],0,"The comparison challenges the assumption that increasing water always increases yield."),
];

export const pilotItemsFor = (mapping: PilotKey) => naccaPilotItems.filter(q => q.mapping === mapping);
export type PilotAttempt = { id: string; correct: boolean };
export function nextPilotItem(mapping: PilotKey, attempts: readonly PilotAttempt[], adaptive: boolean) {
  const pool = pilotItemsFor(mapping);
  const seen = new Set(attempts.map(a => a.id));
  const remaining = pool.filter(q => !seen.has(q.id));
  if (!adaptive) return remaining[0];
  const last = attempts[attempts.length - 1];
  const previous = pool.find(q => q.id === last?.id);
  const target = previous ? Math.max(1, Math.min(3, previous.difficulty + (last.correct ? 1 : -1))) : 2;
  return remaining.sort((a,b) => Math.abs(a.difficulty-target)-Math.abs(b.difficulty-target))[0];
}
export function pilotResult(mapping: PilotKey, attempts: readonly PilotAttempt[]) {
  const valid = new Map<string, boolean>();
  const ids = new Set(pilotItemsFor(mapping).map(q => q.id));
  for (const a of attempts) if (ids.has(a.id) && !valid.has(a.id)) valid.set(a.id,a.correct);
  const correct = [...valid.values()].filter(Boolean).length;
  return { correct, total: valid.size, percent: valid.size ? Math.round(correct / valid.size * 100) : null };
}
