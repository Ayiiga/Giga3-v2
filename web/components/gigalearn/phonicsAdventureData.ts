import { discoveryDecks } from "./discoveryObjects";

export type SoundCard = { id: string; letters: string; example: string; contrast: string; cue: string; pictureId?: string; practice: string };
const card = (id: string, letters: string, example: string, contrast: string, cue: string, practice: string, pictureId?: string): SoundCard => ({id, letters, example, contrast, cue, practice, pictureId});

export const phonicsGroups: SoundCard[][] = [
  [
    card("s","s","spoon","moon","Make a long hiss without adding a vowel.","sat","spoon"),
    card("a","a","apple","orange","Open your mouth for the short vowel in apple.","ant","apple"),
    card("t","t","table","bag","Release the tongue tip briefly behind the upper teeth.","tap","table"),
    card("i","i","in","out","Listen to the short vowel in in.","sit"),
    card("p","p","pencil","table","Close your lips and release a little puff of air.","pin","pencil"),
    card("n","n","nose","mouth","Touch your tongue behind your upper teeth and let air through your nose.","nap","nose"),
  ],
  [
    card("ck","c, k, ck","cat","dog","Listen for the same sound in cat, kit and back.","sack","cat"),
    card("e","e","egg","apple","Listen to the short vowel at the start of egg.","pet"),
    card("h","h","hen","goat","Breathe gently out with your mouth open.","hat","hen"),
    card("r","r","rabbit","pig","Listen to the first sound in rabbit.","rat","rabbit"),
    card("m","m","mango","pear","Close your lips and hum.","mat","mango"),
    card("d","d","dog","cat","Release the tongue briefly behind the upper teeth with your voice on.","dad","dog"),
  ],
  [
    card("g","g","goat","hen","Listen to the first sound in goat.","gap","goat"),
    card("o","o","pot","pet","Listen for the vowel in pot.","pot"),
    card("u","u","cup","cap","Listen for the vowel in cup.","cup","cup"),
    card("l","l","lion","dog","Lift the tongue tip behind the upper teeth.","lip","lion"),
    card("f","f","fork","spoon","Let air pass between your upper teeth and lower lip.","fan","fork"),
    card("b","b","ball","cup","Close and release your lips with your voice on.","bat","ball"),
  ],
  [
    card("ai","ai","rain","ran","Listen for the long vowel in rain.","rain"),
    card("j","j","jam","ham","Listen for the first sound in jam.","jam"),
    card("oa","oa","goat","got","Listen for the long vowel in goat.","boat","goat"),
    card("ie","ie","pie","pea","Listen for the vowel in pie.","tie"),
    card("ee","ee","teeth","tent","Listen for the long vowel in teeth.","see","teeth"),
    card("or","or","fork","fan","Listen for the vowel in fork in your classroom accent.","fork","fork"),
  ],
  [
    card("z","z","zebra","lion","Make a voiced buzzing sound.","zip","zebra"),
    card("w","w","watermelon","mango","Round your lips then open them.","win","watermelon"),
    card("ng","ng","wing","win","Listen for the last sound in wing.","ring"),
    card("v","v","van","fan","Let air pass between teeth and lower lip with your voice on.","van"),
    card("oo-short","oo","book","boot","Listen to the vowel in book.","look","book"),
    card("oo-long","oo","spoon","spun","Listen to the long vowel in spoon.","moon","spoon"),
  ],
  [
    card("y","y","yes","less","Listen for the beginning sound in yes.","yes"),
    card("x","x","box","bog","Listen for the two sounds at the end of box.","fox"),
    card("ch","ch","chair","share","Listen for the beginning sound in chair.","chin","chair"),
    card("sh","sh","sheep","seep","Make a quiet shushing sound.","ship","sheep"),
    card("th-unvoiced","th","thin","tin","Place your tongue gently between your teeth and blow air.","thin"),
    card("th-voiced","th","this","dis","Place your tongue gently between your teeth and use your voice.","this"),
  ],
  [
    card("qu","qu","queen","keen","Listen for the two sounds at the start of queen.","quit"),
    card("ou","ou","cloud","cold","Listen for the vowel in cloud.","out"),
    card("oi","oi","coin","cone","Listen for the vowel in coin.","coin"),
    card("ue","ue","blue","blow","Listen for the vowel in blue.","blue"),
    card("er","er","her","hair","Listen to the vowel in her in your classroom accent.","her"),
    card("ar","ar","car","care","Listen to the vowel in car in your classroom accent.","car"),
  ],
];

export const phonicsPictures = Object.values(discoveryDecks).flat();
export const phonicsPicture = (id?: string) => phonicsPictures.find(p => p.id === id);

export const trickyWords = [
  {word:"the", note:"The letters th represent a sound. The vowel changes between weak and strong forms.", sentence:"The cat sat."},
  {word:"I", note:"This word uses the letter name I.", sentence:"I can sit."},
  {word:"to", note:"The t is regular. The o often sounds like the vowel in moon, or a weak vowel.", sentence:"Go to the mat."},
  {word:"do", note:"The d is regular. The o sounds like the vowel in moon in the strong form.", sentence:"I can do it."},
  {word:"was", note:"Listen to the vowel and the voiced ending; accents may differ.", sentence:"It was fun."},
  {word:"said", note:"The s and d are regular. The ai sounds like the vowel in bed.", sentence:"She said yes."},
];

export const creativeProjects = {
  discovery: [
    {title:"Object detective", prompt:"With a grown-up, find two safe large objects. Describe one by colour, shape or texture and let your partner guess.", reflection:"What clue helped your partner?"},
    {title:"Make a rhythm", prompt:"Clap a short rhythm, pause and invite a grown-up to copy it. Make a different one.", reflection:"Which rhythm did you invent?"},
  ],
  foundation: [
    {title:"My picture dictionary", prompt:"Draw three safe objects you know, label each and read the words to a partner. Find a shared sound.", reflection:"Which words share a sound and where?"},
    {title:"Story maker", prompt:"Choose a character, place and problem. Draw or write a beginning, middle and ending. Ask a partner for a different ending.", reflection:"How did your story change?"},
    {title:"Design a shop", prompt:"Use paper counters to price three pretend items. Give your partner a budget and work out two different baskets.", reflection:"How did you stay within the budget?"},
    {title:"Robot route", prompt:"Draw a grid on paper. Give a partner directions to a destination, then test a different route.", reflection:"Which route used fewer steps and why?"},
  ],
  exploration: [
    {title:"Design a paper bridge", prompt:"With an adult, fold two paper bridges between books. Predict which holds more paper counters. Test with identical spans and loads.", reflection:"What did you keep the same? What would you redesign?"},
    {title:"Invent a water-saving idea", prompt:"Draw a way to reduce water waste at school. Compare two ideas with a partner without handling electrical devices or plumbing.", reflection:"What evidence would show your idea works?"},
  ],
  mastery: [
    {title:"Plan a fair investigation", prompt:"Choose a safe school question. Identify a variable to change, what to measure and what to keep the same. Ask a teacher to review before testing.", reflection:"What evidence would change your conclusion?"},
    {title:"Design for your community", prompt:"Identify a community need, sketch two solutions, compare costs and accessibility, and seek feedback from a classmate.", reflection:"How did the feedback change your design?"},
  ],
} as const;
