export const readers = [
 {title:"Pat and Nan",group:1,text:"Pat sat. Nan sat.",help:[],question:"Who sat with Pat?",choices:["Nan","Sam","Dan"],answer:0,create:"Act out sitting and standing with a partner."},
 {title:"The red hat",group:2,text:"Sam had a red hat. Pat had a hat.",help:["a"],question:"What colour was Sam's hat?",choices:["Pink","Red","Green"],answer:1,create:"Draw a hat and tell someone about its colour."},
 {title:"A bag",group:3,text:"A dog sat. A cat hid in a bag.",help:["a"],question:"Where did the cat hide?",choices:["In a cup","On a mat","In a bag"],answer:2,create:"Draw a new hiding place and explain your choice."},
 {title:"Rain",group:4,text:"It is rain. A goat can sit. A tree is wet.",help:["a","is"],question:"What is wet?",choices:["A tree","A hat","A bag"],answer:0,create:"Tell a partner what changes when rain falls."},
 {title:"The book",group:5,text:"Sam took a book. Nan took a book. Sam can read.",help:["a","read"],question:"What did Nan take?",choices:["A ball","A book","A bag"],answer:1,create:"Make a drawing for a new book."},
 {title:"The ship",group:6,text:"A ship is big. A fish is in the sea.",help:["a","is","the","sea"],question:"What is in the sea?",choices:["A goat","A cat","A fish"],answer:2,create:"Invent a different sea adventure."},
 {title:"A coin",group:7,text:"A coin is in a bag. Sam can count it. Sam has a blue bag.",help:["a","is","has"],question:"What colour is the bag?",choices:["Blue","Red","Pink"],answer:0,create:"Draw two ways to use a pretend coin."},
] as const;

export const soundBoxes = [
 {word:"sat",sounds:["s","a","t"],choices:[2,3,4]},
 {word:"ship",sounds:["sh","i","p"],choices:[4,2,3]},
 {word:"rain",sounds:["r","ai","n"],choices:[3,4,2]},
 {word:"book",sounds:["b","oo","k"],choices:[2,4,3]},
 {word:"stop",sounds:["s","t","o","p"],choices:[3,4,5]},
 {word:"ring",sounds:["r","i","ng"],choices:[4,3,2]},
] as const;

export const rhymeRounds = [
 {word:"cat",choices:["dog","hat","cup"],answer:"hat"},
 {word:"sun",choices:["fun","sit","bag"],answer:"fun"},
 {word:"pin",choices:["pen","pot","tin"],answer:"tin"},
 {word:"boat",choices:["goat","book","bag"],answer:"goat"},
] as const;

export const wordChanges = [
 {from:"sat",target:"sit",position:1,choices:["o","i","u"]},
 {from:"pin",target:"tin",position:0,choices:["t","s","m"]},
 {from:"cat",target:"cap",position:2,choices:["n","d","p"]},
 {from:"bag",target:"bug",position:1,choices:["u","i","e"]},
] as const;

export function changeLetter(word:string, position:number, letter:string) {
 return word.slice(0,position)+letter+word.slice(position+1);
}
export const traceLetters = "abcdefghijklmnopqrstuvwxyz".split("");
// Original simple stroke guides. Other letters use an outline for free practice, not automated handwriting assessment.
export const strokeGuides: Record<string, readonly string[]> = {
 s:["M 112 75 C 70 44 43 76 68 98 S 130 120 109 151 Q 83 177 50 149"],
 a:["M 108 91 C 80 55 43 87 48 125 S 91 167 108 134","M 108 79 L 108 158"],
 t:["M 82 40 L 82 136 Q 82 157 106 151","M 51 83 L 119 83"],
 i:["M 82 83 L 82 155","M 82 55 L 82 57"],
 p:["M 55 79 L 55 190","M 55 94 C 115 38 151 151 55 145"],
 n:["M 55 80 L 55 155","M 55 105 Q 105 47 115 105 L 115 155"],
};
