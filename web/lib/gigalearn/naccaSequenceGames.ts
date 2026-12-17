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
  {id:"b2-syllable-builder", mapping:"b2Blend", title:"Syllable builder", prompt:"Arrange the two syllables to make picnic, then say the word.", steps:["pic","nic"], shuffled:["nic","pic"], explanation:"Join pic and nic to read picnic."},
  {id:"b2-compound-builder", mapping:"b2Structure", title:"Compound word builder", prompt:"Build the word football using its two smaller words.", steps:["foot","ball"], shuffled:["ball","foot"], explanation:"Foot and ball combine to form football."},
  {id:"b3-cluster-builder", mapping:"b3Cluster", title:"Consonant cluster builder", prompt:"Build the word string, starting with its three consonant sounds.", steps:["s","t","r","ing"], shuffled:["ing","r","s","t"], explanation:"The opening consonant cluster is s, t and r."},
  {id:"b3-diphthong-builder", mapping:"b3Diphthong", title:"Vowel glide builder", prompt:"Build the word cloud by arranging its three written parts.", steps:["cl","ou","d"], shuffled:["d","cl","ou"], explanation:"Cloud contains the vowel glide represented by ou."},
  {id:"s3-reflex-pathway", mapping:"s3CNS", title:"Reflex pathway challenge", prompt:"Arrange the signal pathway in a simple spinal withdrawal reflex, from stimulus detection to response.", steps:["Sensory receptor","Sensory neuron","Spinal relay","Motor neuron","Skeletal muscle"], shuffled:["Motor neuron","Skeletal muscle","Spinal relay","Sensory receptor","Sensory neuron"], explanation:"Sensory information travels to spinal circuits, which activate motor neurons and produce a muscular response."},
  {id:"s3-neuron-pathway", mapping:"s3Impulse", title:"Neural signal explorer", prompt:"Arrange the usual signal pathway through a neuron and across a chemical synapse.", steps:["Receiving region","Cell body","Axon","Axon terminal","Chemical synapse"], shuffled:["Axon terminal","Chemical synapse","Cell body","Axon","Receiving region"], explanation:"A typical neuron receives input, integrates it and conducts an action potential along its axon; chemical messengers then transfer information at a synapse."},
  {id:"b4-prefix-builder", mapping:"b4Prefix", title:"Prefix meaning builder", prompt:"Build the word meaning 'write again' by arranging its two parts.", steps:["re","write"], shuffled:["write","re"], explanation:"Re- means again. Adding it to write creates rewrite."},
  {id:"b5-story-order", mapping:"b5Sequence", title:"Story sequence challenge", prompt:"Read this story: Afia selected a book, read it, wrote a review and shared the review with her class. Arrange the four main events.", steps:["Selected a book","Read the book","Wrote a review","Shared the review"], shuffled:["Shared the review","Read the book","Selected a book","Wrote a review"], explanation:"The events follow the order in the story, from choosing the book to sharing the review."},
];

export function checkSequence(game: SequenceGame, selection: readonly string[]) {
  return selection.length === game.steps.length && game.steps.every((step,index) => step === selection[index]);
}
