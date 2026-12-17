import type { PilotKey } from "./naccaPilot";

export type SequenceGame = {
  id: string;
  mapping: PilotKey;
  title: string;
  prompt: string;
  steps: readonly string[];
  shuffled: readonly string[];
  explanation: string;
};

export const sequenceGames: readonly SequenceGame[] = [
  {id:"water-cycle", mapping:"water", title:"Water cycle explorer", prompt:"Start with water evaporating from a pond. Arrange the stages until the water returns to the pond.", steps:["Evaporation","Condensation","Precipitation","Collection"], shuffled:["Precipitation","Collection","Evaporation","Condensation"], explanation:"Water evaporates, cools to form droplets, falls as precipitation and gathers in water bodies. The cycle continues."},
  {id:"housefly-cycle", mapping:"housefly", title:"Housefly life cycle", prompt:"Arrange the stages starting with the egg.", steps:["Egg","Larva","Pupa","Adult"], shuffled:["Pupa","Adult","Egg","Larva"], explanation:"The egg hatches into a larva, which develops into a pupa before the adult emerges."},
  {id:"grasshopper-cycle", mapping:"grasshopper", title:"Grasshopper life cycle", prompt:"Arrange the stages starting with the egg.", steps:["Egg","Nymph","Adult"], shuffled:["Adult","Egg","Nymph"], explanation:"Grasshoppers grow from eggs into nymphs and then adults without a pupal stage."},
  {id:"alphabet-trail", mapping:"alphabet", title:"Alphabet trail", prompt:"Arrange the letters in alphabetical order.", steps:["M","N","O","P"], shuffled:["O","M","P","N"], explanation:"M, N, O and P occur consecutively in the alphabet."},
  {id:"sound-train", mapping:"blend", title:"Sound train", prompt:"Build the word 'pan' by arranging the letters, then say the sounds together.", steps:["p","a","n"], shuffled:["n","p","a"], explanation:"Blend the sounds represented by p, a and n to read pan."},
  {id:"syllable-train", mapping:"segment", title:"Syllable train", prompt:"Say rabbit and clap its two syllables. Arrange the written parts in order.", steps:["rab","bit"], shuffled:["bit","rab"], explanation:"Rabbit has two syllables, rab and bit. Say both parts aloud."},
  {id:"rhyme-builder", mapping:"rhyme", title:"Rhyming word builder", prompt:"Build the word 'lake' using the initial letter and the ending shared with cake.", steps:["l","ake"], shuffled:["ake","l"], explanation:"Cake and lake share the ending sound. Change the first sound and read the new word aloud."},
];

export function checkSequence(game: SequenceGame, selection: readonly string[]) {
  return selection.length === game.steps.length && game.steps.every((step,index) => step === selection[index]);
}
