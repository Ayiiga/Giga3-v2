/** Original practice items mapped to inspected NaCCA curriculum pages.
 * This is a limited coverage pilot, not an official or approved examination.
 */
export const naccaPilotStandards = {
  number: { level: "Basic 7", subject: "Mathematics", strand: "Number", subStrand: "Number and Numeration Systems", standard: "B7.1.1.1", indicator: "B7.1.1.1.1", objective: "Represent large quantities using base-ten models.", source: "https://nacca.gov.gh/wp-content/uploads/2022/10/MATHEMATICS-CCP-B7-B9.pdf#page=32", edition: "2020" },
  sound: { level: "Basic 1", subject: "English Language", strand: "Reading", subStrand: "Phonics", standard: "B1.2.2.1", indicator: "B1.2.2.1.2", objective: "Recognise letter sounds; practise saying them with a teacher.", source: "https://nacca.gov.gh/wp-content/uploads/2019/04/ENGLISH-LOWER-PRIMARY-B1-B3.pdf#page=41", edition: "2019" },
  alphabet: { level: "Basic 1", subject: "English Language", strand: "Reading", subStrand: "Phonics", standard: "B1.2.2.1", indicator: "B1.2.2.1.1", objective: "Recognise the sequence of letters in the alphabet.", source: "https://nacca.gov.gh/wp-content/uploads/2019/04/ENGLISH-LOWER-PRIMARY-B1-B3.pdf#page=41", edition: "2019" },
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
