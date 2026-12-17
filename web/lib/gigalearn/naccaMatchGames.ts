import type { PilotKey } from "./naccaPilot";

export type MatchGame = { id:string; mapping:PilotKey; title:string; prompt:string; pairs:readonly (readonly [string,string])[] };
export const matchGames: readonly MatchGame[] = [
  {"id":"match-one-more","mapping":"m1CompareWords","title":"One more match","prompt":"Match each number to the number that is one more.","pairs":[["18","19"],["32","33"],["57","58"],["89","90"]]},
  {"id":"match-join","mapping":"m1Join","title":"Joining groups","prompt":"Match the groups to their combined total.","pairs":[["3 and 4","7"],["5 and 6","11"],["8 and 7","15"],["9 and 9","18"]]},
  {"id":"match-inverse","mapping":"m1Inverse","title":"Fact family match","prompt":"Match each subtraction to an addition that checks it.","pairs":[["8 − 3 = 5","3 + 5 = 8"],["12 − 4 = 8","4 + 8 = 12"],["15 − 6 = 9","6 + 9 = 15"],["17 − 7 = 10","7 + 10 = 17"]]},
  {"id":"match-doubles","mapping":"m1Facts","title":"Double it","prompt":"Match each number to its double.","pairs":[["2","4"],["3","6"],["4","8"],["5","10"]]},
  {"id":"match-coin","mapping":"m1Money","title":"Pesewa shop","prompt":"Match each coin collection to its value.","pairs":[["Two 5p coins","10p"],["Two 10p coins","20p"],["Two 20p coins","40p"],["Two 50p coins","GH₵1"]]},
  {"id":"match-plane","mapping":"m1Shapes","title":"Shape detective","prompt":"Match each description to the correct plane shape.","pairs":[["No straight sides","Circle"],["Three straight sides","Triangle"],["Four equal sides and four right angles","Square"],["Six straight sides","Hexagon"]]},
  {"id":"match-solids","mapping":"m1Solids","title":"Solid shape safari","prompt":"Match each description to the solid.","pairs":[["Ball-shaped","Sphere"],["Six square faces","Cube"],["Two circular flat faces","Cylinder"],["One circular flat face and one pointed tip","Cone"]]},
  {"id":"match-place-tens","mapping":"m2Place","title":"Tens and ones","prompt":"Match each model to its numeral.","pairs":[["3 tens, 2 ones","32"],["2 tens, 3 ones","23"],["4 tens, 7 ones","47"],["7 tens, 0 ones","70"]]},
  {"id":"match-equivalent","mapping":"m2Equivalent","title":"Expanded number match","prompt":"Match each expanded expression to its numeral.","pairs":[["300 + 40 + 6","346"],["400 + 50","450"],["700 + 2","702"],["800 + 20 + 5","825"]]},
  {"id":"match-quarters","mapping":"m2FractionRelation","title":"Fraction pieces","prompt":"Match each quantity of equal parts to its description.","pairs":[["1 of 2 equal parts","One half"],["1 of 4 equal parts","One quarter"],["3 of 4 equal parts","Three quarters"],["4 of 4 equal parts","One whole"]]},
  {"id":"match-cedis","mapping":"m2Money","title":"Cedi market","prompt":"Match the note collection to its total value.","pairs":[["GH₵5 + GH₵2","GH₵7"],["GH₵10 + GH₵5","GH₵15"],["GH₵20 + GH₵2","GH₵22"],["GH₵20 + GH₵10 + GH₵5","GH₵35"]]},
  {"id":"match-time","mapping":"m2Hours","title":"Hour match","prompt":"Match each event to its duration.","pairs":[["9 am to 10 am","1 hour"],["1 pm to 3 pm","2 hours"],["10 am to 1 pm","3 hours"],["8 am to noon","4 hours"]]},
  {"id":"match-pictograph","mapping":"m2Pictograph","title":"Picture graph match","prompt":"Each star represents two books. Match the stars to the number of books.","pairs":[["★","2"],["★★","4"],["★★★","6"],["★★★★","8"]]},
  {"id":"match-thousands","mapping":"m3Place","title":"Place-value match","prompt":"Match the expanded form to the numeral.","pairs":[["2000 + 300 + 40 + 1","2341"],["3000 + 200 + 10 + 4","3214"],["4000 + 30 + 2","4032"],["1000 + 400 + 20 + 3","1423"]]},
  {"id":"match-integers","mapping":"m3Signed","title":"Above and below","prompt":"Sea level is zero. Match each position to its signed value.","pairs":[["3 m above sea level","+3"],["7 m below sea level","−7"],["5 m above sea level","+5"],["2 m below sea level","−2"]]},
  {"id":"match-array","mapping":"m3Array","title":"Array multiplication","prompt":"Match each rectangular array to its total number of cells.","pairs":[["2 rows of 3","6"],["3 rows of 3","9"],["3 rows of 4","12"],["4 rows of 5","20"]]},
  {"id":"match-sharing","mapping":"m3Share","title":"Fair share match","prompt":"Match each sharing problem to the number received by each pupil.","pairs":[["8 among 4","2"],["12 among 4","3"],["20 among 4","5"],["24 among 4","6"]]},
  {"id":"match-fraction","mapping":"m3UnitFraction","title":"Fraction notation match","prompt":"Match the selected equal parts to fraction notation.","pairs":[["2 of 5 equal parts","2/5"],["3 of 4 equal parts","3/4"],["1 of 8 equal parts","1/8"],["4 of 7 equal parts","4/7"]]},
  {"id":"match-units","mapping":"m3MassCapacity","title":"Mass and capacity match","prompt":"Match each quantity to an equivalent quantity in smaller units.","pairs":[["1 kg","1000 g"],["3 kg","3000 g"],["2 L","2000 mL"],["4 L","4000 mL"]]},
  {"id":"kg-body-functions","mapping":"kgExternal","title":"Body part discovery","prompt":"With an adult, read each body-part name and match it to what it helps us do.","pairs":[["Eyes","See"],["Ears","Hear"],["Nose","Smell"],["Hands","Hold objects"]]},
  {"id":"kg-inside-functions","mapping":"kgOrganFunction","title":"Inside my body","prompt":"Match each part inside the body to one of its jobs. Ask a teacher to read the cards aloud.","pairs":[["Heart","Moves blood"],["Lungs","Help us breathe"],["Brain","Helps us think"],["Stomach","Helps digest food"]]},
  {"id":"sc4-animal-groups","mapping":"sc4Animals","title":"Animal group explorer","prompt":"Match each animal to its group.","pairs":[["Goat","Mammal"],["Butterfly","Insect"],["Pigeon","Bird"],["Lizard","Reptile"]]},
  {"id":"sc4-plant-jobs","mapping":"sc4PlantParts","title":"Plant parts laboratory","prompt":"Match each plant part to a typical function.","pairs":[["Roots","Absorb water"],["Stem","Support leaves"],["Leaves","Make sugars using light"],["Flower","Helps sexual reproduction"]]},
  {"id":"sc4-digestive-jobs","mapping":"sc4Digest","title":"Digestion detective","prompt":"Match each digestive organ to its role.","pairs":[["Mouth","Chews food"],["Oesophagus","Carries food to stomach"],["Stomach","Mixes food with digestive juices"],["Small intestine","Absorbs most nutrients"]]},
  {"id":"sc4-state-changes","mapping":"sc4Heat","title":"State change challenge","prompt":"Match each change to its scientific name.","pairs":[["Solid ice becomes water","Melting"],["Water becomes vapour","Vaporisation"],["Water vapour forms droplets","Condensation"],["Water becomes ice","Freezing"]]},
  {"id":"sc4-electric-effects","mapping":"sc4ElectricUse","title":"Electricity around us","prompt":"Match each appliance to its main useful output.","pairs":[["LED lamp","Light"],["Electric fan","Movement"],["Electric kettle","Heat"],["Electric doorbell","Sound"]]},
  {"id":"sc5-life-processes","mapping":"sc5Life","title":"Life process detective","prompt":"Match each example to the process it demonstrates.","pairs":[["Seedling becomes taller","Growth"],["Plant bends toward light","Sensitivity"],["Cells release energy from food","Respiration"],["Body removes metabolic waste","Excretion"]]},
  {"id":"sc5-material-lab","mapping":"sc5Materials","title":"Material property match","prompt":"Match each observation to the material property.","pairs":[["You can see clearly through it","Transparent"],["You cannot see through it","Opaque"],["It bends without breaking","Flexible"],["It resists scratching","Hard"]]},
  {"id":"sc5-mixture-lab","mapping":"sc5Separate","title":"Separation challenge","prompt":"Choose the appropriate separation process for each example.","pairs":[["Remove insoluble sand from water","Filtration"],["Recover dissolved salt from water","Evaporation"],["Separate large stones from fine sand","Sieving"],["Remove a floating oil layer from water","Skimming"]]},
  {"id":"sc5-respiratory","mapping":"sc5Respiratory","title":"Breathing explorer","prompt":"Match each respiratory part to a function.","pairs":[["Nose","Filters and warms incoming air"],["Trachea","Carries air toward the bronchi"],["Lungs","Exchange oxygen and carbon dioxide"],["Diaphragm","Changes chest volume"]]},
  {"id":"sc5-circuit-components","mapping":"sc5Circuit","title":"Circuit detective","prompt":"Match each circuit component to its role.","pairs":[["Cell","Supplies electrical energy"],["Wire","Provides a conducting connection"],["Switch","Opens or closes the circuit"],["Lamp","Produces light"]]},
  {"id":"sc5-energy-transfer","mapping":"sc5Energy","title":"Energy transformation match","prompt":"Match each device to its main intended energy output.","pairs":[["Powered speaker","Sound"],["Electric heater","Thermal energy"],["LED torch","Light"],["Electric motor","Motion"]]},
];
export function isCorrectPair(game:MatchGame,left:number,right:number):boolean{
 return Number.isInteger(left)&&Number.isInteger(right)&&left>=0&&left<game.pairs.length&&right===left;
}
export function rightCardOrder(length:number,round=0):number[]{
 const n=Math.max(0,Math.trunc(length));
 if(n<2)return Array.from({length:n},(_,i)=>i);
 const shift=1+((Math.max(0,Math.trunc(round))%(n-1)));
 return Array.from({length:n},(_,i)=>(i+shift)%n);
}
