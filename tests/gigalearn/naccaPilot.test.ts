import { describe, expect, it } from "vitest";
import { naccaPilotItems, naccaPilotStandards, nextPilotItem, pilotItemsFor, pilotResult } from "../../web/lib/gigalearn/naccaPilot";

describe("NaCCA curriculum practice pilot", () => {
  it("maps every original item to a source-backed standard and indicator", () => {
    expect(new Set(naccaPilotItems.map(q => q.id)).size).toBe(naccaPilotItems.length);
    for (const q of naccaPilotItems) {
      const m = naccaPilotStandards[q.mapping];
      if (m.level.startsWith("SHS")) {
        expect(m.standard).toMatch(/^\d+\.\d+\.\d+\.CS\.\d+$/);
        expect(m.indicator).toMatch(/^\d+\.\d+\.\d+\.LI\.\d+$/);
        expect(m.standard.split(".").slice(0,3)).toEqual(m.indicator.split(".").slice(0,3));
      } else expect(m.indicator.startsWith(m.standard + ".")).toBe(true);
      expect(m.source).toMatch(/^https:\/\/(www\.)?nacca\.gov\.gh\//);
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(q.options[q.answer]).toBeTruthy();
      expect(q.explanation.length).toBeGreaterThan(10);
    }
  });
  it("adapts difficulty upward or downward without repeating answered questions", () => {
    expect(nextPilotItem("number", [], true)?.difficulty).toBe(2);
    expect(nextPilotItem("number", [{id:"num-3",correct:true}], true)?.difficulty).toBe(3);
    expect(nextPilotItem("number", [{id:"num-3",correct:false}], true)?.difficulty).toBe(1);
    expect(nextPilotItem("number", pilotItemsFor("number").map(q=>({id:q.id,correct:true})), true)).toBeUndefined();
  });
  it("ignores duplicates and other activities in diagnostic results", () => {
    expect(pilotResult("number", [{id:"num-1",correct:true},{id:"num-1",correct:false},{id:"num-2",correct:false},{id:"sound-1",correct:true}])).toEqual({correct:1,total:2,percent:50});
    expect(pilotResult("number", [])).toEqual({correct:0,total:0,percent:null});
  });
  it("keeps phonics and alphabet games within their own Basic 1 indicators", () => {
    expect(pilotItemsFor("sound")).toHaveLength(3);
    expect(pilotItemsFor("sound").every(q=>!!q.audio)).toBe(true);
    expect(pilotItemsFor("alphabet")).toHaveLength(3);
    expect(naccaPilotStandards.sound.indicator).toBe("B1.2.2.1.2");
    expect(naccaPilotStandards.alphabet.indicator).toBe("B1.2.2.1.1");
  });
});

describe("JHS curriculum expansion", () => {
  it("includes three original questions for each of the six new grade-subject mappings", () => {
    const keys = ["water", "mixtures", "grasshopper", "summary7", "summary8", "reading9"] as const;
    for (const key of keys) {
      expect(pilotItemsFor(key)).toHaveLength(3);
      expect(pilotItemsFor(key).map(q => q.difficulty)).toEqual([1,2,3]);
      expect(nextPilotItem(key, [], true)?.difficulty).toBe(2);
      const middle = pilotItemsFor(key)[1]!;
      expect(nextPilotItem(key, [{ id: middle.id, correct: true }], true)?.difficulty).toBe(3);
      expect(nextPilotItem(key, [{ id: middle.id, correct: false }], true)?.difficulty).toBe(1);
    }
    expect(naccaPilotItems).toHaveLength(1220);
  });
  it("treats coincident indicator numbers in different subjects as separate mappings", () => {
    expect(naccaPilotStandards.grasshopper.subject).toBe("Science");
    expect(naccaPilotStandards.summary7.subject).toBe("English Language");
    expect(pilotResult("water", [{id:"sum7-1",correct:true}]).total).toBe(0);
    expect(naccaPilotStandards.water.source).toContain("SCIENCE.pdf#page=44");
    expect(naccaPilotStandards.summary8.source).toContain("ENGLISH-LANGUAGE.pdf#page=85");
  });
});

describe("additional JHS curriculum topics", () => {
  it("covers six new indicators with three graduated original questions each", () => {
    for (const key of ["waterImportance","housefly","flyPrevention","textEvidence","nouns","pronouns"] as const) {
      expect(pilotItemsFor(key).map(q => q.difficulty)).toEqual([1,2,3]);
      const mid = pilotItemsFor(key)[1]!;
      expect(nextPilotItem(key,[{id:mid.id,correct:true}],true)?.difficulty).toBe(3);
      expect(nextPilotItem(key,[{id:mid.id,correct:false}],true)?.difficulty).toBe(1);
    }
  });
});

it("includes all six Basic 1 phonics indicators under B1.2.2.1", () => {
  const mappings = Object.values(naccaPilotStandards).filter(m=>m.subject==="English Language"&&m.standard==="B1.2.2.1");
  expect(mappings.map(m=>m.indicator).sort()).toEqual(Array.from({length:6},(_,i)=>"B1.2.2.1."+(i+1)));
  for (const key of ["oralBlend","oralSegment","soundChange","spellSound","blend","segment","decode","rhyme"] as const) {
    expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2,3]);
  }
});

it("keeps KG, upper primary and secondary source mappings in their original curriculum formats", () => {
  for (const key of ["kgCount1","kgCount2","kgSounds","cyclicMovement","dayNight","plantWater","realClosure","realRational"] as const) {
    expect(pilotItemsFor(key)).toHaveLength(3);
    expect(naccaPilotStandards[key].source).toMatch(/#page=\d+$/);
  }
  expect(naccaPilotStandards.realClosure.standard).toBe("1.1.1.CS.1");
  expect(naccaPilotStandards.realClosure.indicator).toBe("1.1.1.LI.1");
  expect(naccaPilotStandards.kgSounds.indicator).toBe("K2.1.1.1.5");
});

it("covers each Basic 2 and Basic 3 phonics standard B2/B3.2.2.1 with graduated activities",()=>{
 for(const grade of [2,3]){
   const mappings=Object.entries(naccaPilotStandards).filter(([,m])=>m.subject==="English Language"&&m.standard==="B"+grade+".2.2.1");
   expect(mappings.map(([,m])=>m.indicator).sort()).toEqual([1,2,3].map(i=>"B"+grade+".2.2.1."+i));
 }
 for(const key of ["b2Blend","b2Decode","b2Structure","b2Rhyme","b2Digraph","b3Spell","b3Decode","b3Structure","b3Rhyme","b3Digraph","b3Diphthong","b3Cluster"] as const){
   expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2,3]);
 }
});

it("includes Basic 5 data and Basic 6 number indicators with graduated practice",()=>{
  for(const key of ["b5DataOrigins","b5MediaData","b5DoubleBars","b6Model","b6Words","b6NumberChart","b6Compare"] as const){
    expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,1,2,2,3,3]);
  }
  for(const key of ["b5Chance","b5DesignChance","b5ChanceTrials"] as const){
    expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2,3]);
  }
});

it("distinguishes repeated SHS indicator identifiers by content standard",()=>{
  const keys=["shs2Surds","shs2Indices","shs2LogLaws","shs2IndexApplications","shs2ScienceLogs","shs2Modulo","shs2ModuloApplications"] as const;
  expect(new Set(keys.map(k=>naccaPilotStandards[k].standard+"/"+naccaPilotStandards[k].indicator)).size).toBe(7);
  expect(naccaPilotStandards.shs2Surds.indicator).toBe(naccaPilotStandards.shs2Modulo.indicator);
  expect(naccaPilotStandards.shs2Surds.standard).not.toBe(naccaPilotStandards.shs2Modulo.standard);
  for(const key of keys)expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2,3]);
});

it("preserves SHS3 General Science mappings and separates repeated indicator numbers",()=>{
  const keys=["s3Air","s3CarbonDioxide","s3Oxygen","s3CNS","s3PNS","s3Autonomic","s3Impulse","s3Skeleton","s3Muscle","s3Light","s3Optics"] as const;
  for(const key of keys){
    expect(naccaPilotStandards[key].level).toBe("SHS 3");
    expect(naccaPilotStandards[key].subject).toBe("General Science");
    expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2,3]);
  }
  expect(naccaPilotStandards.s3CNS.indicator).toBe(naccaPilotStandards.s3Skeleton.indicator);
  expect(naccaPilotStandards.s3CNS.standard).not.toBe(naccaPilotStandards.s3Skeleton.standard);
});

it("includes upper-primary reading and phonics across twelve new mappings",()=>{
 for(const key of ["b4SoundPatterns","b4ReadDigraph","b4UseDigraph","b4Prefix","b5HardSoft","b6Endings","b6ComplexWords","b5Meaning","b5Sequence","b5Scan","b5CloseRead","b5Judgment"] as const)expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2,3]);
});
it("does not change adaptive difficulty using unrelated or duplicate attempts",()=>{
 const first=pilotItemsFor("b5Meaning")[1]!;
 expect(nextPilotItem("b5Meaning",[{id:first.id,correct:true},{id:"num-1",correct:false}],true)?.difficulty).toBe(3);
 expect(nextPilotItem("b5Meaning",[{id:first.id,correct:true},{id:first.id,correct:false}],true)?.difficulty).toBe(3);
});

it("includes Basic 7 Computing practice for seventeen distinct indicators",()=>{
  const keys=Object.keys(naccaPilotStandards).filter(k=>k.startsWith("c7")) as (keyof typeof naccaPilotStandards)[];
  expect(keys).toHaveLength(17);
  for(const key of keys){
    expect(naccaPilotStandards[key].subject).toBe("Computing");
    expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2,3]);
  }
});

it("maps eleven Basic 8 and 9 Computing indicators to graduated questions",()=>{
 const keys=Object.keys(naccaPilotStandards).filter(k=>/^c[89]/.test(k)) as (keyof typeof naccaPilotStandards)[];
 expect(keys).toHaveLength(17);
 for(const key of keys){
   expect(naccaPilotStandards[key].subject).toBe("Computing");
   expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2,3]);
 }
});

it("provides graduated RME questions across five distinct religious practices indicators",()=>{
  const keys=["r7WorshipTypes","r7WorshipModes","r7WorshipValues","r7Prayer","r7Songs"] as const;
  for(const key of keys){
    expect(naccaPilotStandards[key].subject).toBe("Religious and Moral Education");
    expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2,3]);
  }
});

it("maps the five new B8–B9 English indicators to graduated practice",()=>{
 for(const key of ["e8Monitor","e8Predict","e8Questions","e8Features","e9Research"] as const){
   expect(naccaPilotStandards[key].subject).toBe("English Language");
   expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2,3]);
 }
});

it("covers 79 newly mapped lower-primary mathematics indicators with unique practice items",()=>{
 const keys=Object.keys(naccaPilotStandards).filter(k=>/^m[123]/.test(k)) as (keyof typeof naccaPilotStandards)[];
 expect(keys).toHaveLength(79);
 expect(new Set(keys.map(k=>naccaPilotStandards[k].indicator)).size).toBe(79);
 expect(keys.every(k=>naccaPilotStandards[k].subject==="Mathematics"&&pilotItemsFor(k).length>=2)).toBe(true);
 expect(Object.keys(naccaPilotStandards)).toHaveLength(499);
 expect(new Set(naccaPilotItems.map(q=>q.stem)).size).toBe(naccaPilotItems.length);
});

it("maps the first eight Career Technology indicators",()=>{const keys=Object.keys(naccaPilotStandards).filter(k=>/^ct[789]/.test(k)) as (keyof typeof naccaPilotStandards)[];expect(keys).toHaveLength(8);for(const key of keys)expect(pilotItemsFor(key)).toHaveLength(2);});

it("maps ten new KG indicators to the inspected 2019 curriculum and does not confuse oral practice with mastery",()=>{
 const keys=["kgSelf","kgBodySong","kgExternal","kgCareSong","kgInside","kgOrganFunction","kgOrganWords","kgOrganPhonics","kgDrawBody","kgCareTalk"] as const;
 for(const key of keys){
  expect(naccaPilotStandards[key].subject).toBe("Integrated KG curriculum");
  expect(naccaPilotStandards[key].source).toContain("/KINDERGARTEN.pdf#page=");
  expect(pilotItemsFor(key)).toHaveLength(2);
 }
 expect(pilotItemsFor("kgOrganPhonics").every(q=>!!q.audio)).toBe(true);
});

it("maps eighteen new Basic 4 Science indicators with two distinct questions per indicator",()=>{const keys=Object.keys(naccaPilotStandards).filter(k=>k.startsWith("sc4")) as (keyof typeof naccaPilotStandards)[];expect(keys).toHaveLength(18);for(const key of keys){expect(naccaPilotStandards[key].subject).toBe("Science");expect(pilotItemsFor(key)).toHaveLength(2);}});

it("covers twenty-one visually inspected Basic 5 Science indicators",()=>{const keys=Object.keys(naccaPilotStandards).filter(k=>k.startsWith("sc5")) as (keyof typeof naccaPilotStandards)[];expect(keys).toHaveLength(21);for(const key of keys){expect(naccaPilotStandards[key].level).toBe("Basic 5");expect(naccaPilotStandards[key].subject).toBe("Science");expect(pilotItemsFor(key)).toHaveLength(2);}});

it("maps twenty-four inspected Basic 6 Science indicators",()=>{const keys=Object.keys(naccaPilotStandards).filter(k=>k.startsWith("sc6")) as (keyof typeof naccaPilotStandards)[];expect(keys).toHaveLength(24);for(const key of keys){expect(naccaPilotStandards[key].subject).toBe("Science");expect(naccaPilotStandards[key].level).toBe("Basic 6");expect(pilotItemsFor(key)).toHaveLength(2);}});

it("adds 27 visually sourced Basic 7 Science mappings with 56 original practice items",()=>{const keys=Object.keys(naccaPilotStandards).filter(k=>k.startsWith("sc7")) as (keyof typeof naccaPilotStandards)[];expect(keys).toHaveLength(27);expect(keys.reduce((n,k)=>n+pilotItemsFor(k).length,0)).toBe(56);for(const key of keys){expect(naccaPilotStandards[key].subject).toBe("Science");expect(naccaPilotStandards[key].level).toBe("Basic 7");expect(pilotItemsFor(key).length).toBeGreaterThanOrEqual(2);}});

it("covers sixteen visually sourced Basic 8 Science indicators with graduated original questions",()=>{const keys=["sc8Separation","sc8Atoms","sc8Electron","sc8CellCompare","sc8Organisms","sc8Carbon","sc8CarbonRole","sc8MosquitoCycle","sc8Malaria","sc8SeedBeds","sc8PlantBeds","sc8CropCompare","sc8Feeds","sc8AnimalWater","sc8ToothParts","sc8ToothTypes"] as const;expect(keys).toHaveLength(16);for(const key of keys){expect(naccaPilotStandards[key].subject).toBe("Science");expect(naccaPilotStandards[key].level).toBe("Basic 8");expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2,3]);}});

it("covers eighteen further Basic 8 Science indicators with two distinct questions each",()=>{const keys=["sc8DentalCare","sc8OuterPlanets","sc8FoodWeb","sc8FarmCombinations","sc8FarmLinks","sc8Conversion","sc8EnergyUse","sc8Renewable","sc8Sustainable","sc8HeatTemperature","sc8Transmission","sc8Capacitor","sc8Magnets","sc8NewtonSecond","sc8ComplexMachines","sc8Communicable","sc8DiseaseRisk","sc8Bacterial"] as const;for(const key of keys){expect(naccaPilotStandards[key].subject).toBe("Science");expect(naccaPilotStandards[key].level).toBe("Basic 8");expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);}});

it("covers twenty-one additional Basic 9 Science indicators with graduated original questions",()=>{const keys=Object.keys(naccaPilotStandards).filter(k=>k.startsWith("sc9")) as (keyof typeof naccaPilotStandards)[];expect(keys).toHaveLength(21);for(const key of keys){expect(naccaPilotStandards[key].subject).toBe("Science");expect(naccaPilotStandards[key].level).toBe("Basic 9");expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2,3]);}});

it("covers initial lower-primary science and Basic 4 mathematics gaps",()=>{for(const [prefix,count,level,subject] of [["sc1",8,"Basic 1","Science"],["sc2",4,"Basic 2","Science"],["sc3",5,"Basic 3","Science"],["m4",9,"Basic 4","Mathematics"]] as const){const keys=Object.keys(naccaPilotStandards).filter(k=>k.startsWith(prefix)) as (keyof typeof naccaPilotStandards)[];expect(keys).toHaveLength(count);for(const key of keys){expect(naccaPilotStandards[key].level).toBe(level);expect(naccaPilotStandards[key].subject).toBe(subject);expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);}}});

it("maps eighteen additional priority indicators with distinct graded practice",()=>{for(const key of ["ss7Sanitation","ss8Water","ss9Air","r8Creation","r8Values","r8Naming","c9WordImages","c9SmartArt","c9WordMedia","c9SlideImages","c9SlideMotion","c9SlideData","j8PlaceLarge","j8SkipLarge","j8CompareLarge","shs1ShortVowels","shs1LongVowels","shs1Consonants"] as const){expect(naccaPilotStandards[key].source).toContain("#page=");expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);}});

it("covers new grade-subject combinations with source-page references",()=>{for(const key of ["pc4Parts","pc5Output","pc6Components","pr1Creation","pr4Creator","pr5Unique","pr6Attributes","ph1Past","ph2Sites","ph3Trade","ph4Evidence","jr9Steward","sg1Solids"] as const){expect(naccaPilotStandards[key].source).toContain("#page=");expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);}});

it("maps new French, Government and Biology grade groups",()=>{for(const key of ["fr4Greeting","fr5Greeting","fr6Greeting","gov1Meaning","gov2Global","gov3Systems","bio1Microscope","bio2Organisms","bio3Fermentation"] as const){expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);expect(naccaPilotStandards[key].source).toContain("#page=");}});

it("adds source-inspected SHS physics and B9 rational set practice",()=>{for(const key of ["phy1Units","phy1Dimensions","phy1Notation","phy1Vectors","phy2Density","phy2Buoyancy","phy2Flotation","phy3Moments","phy3Balance","phy3Equilibrium","j9RationalSets"] as const){expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);expect(naccaPilotStandards[key].source).toContain("#page=");}});

it("maps JHS French and design and SHS History",()=>{for(const key of ["cad7Elements","cad8Texture","cad9Form","jfr7Read","jfr8Future","jfr9Past","shHist1Relevance","shHist2Sources","shHist3Corroboration"] as const){expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);expect(naccaPilotStandards[key].source).toContain("#page=");}});

it("maps new PE, PHE and primary RME groups",()=>{for(const key of ["pe1Space","pe2Path","pe4Speed","pe5Balance","phe7Nutrients","phe8Active","pr2Environment"] as const){expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);expect(naccaPilotStandards[key].source).toContain("#page=");}});

it("maps recovered primary PE and History and Basic 3 RME pages",()=>{for(const key of ["pe3Direction","pe6Cooperate","ph5Ancient","ph6EuropeanImpact","pr3CareEnvironment"] as const){expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);expect(naccaPilotStandards[key].source).toContain("#page=");}});

it("maps SHS2 clause forms and SHS3 phrasal verbs from visually inspected pages",()=>{for(const key of ["shs2ClauseForms","shs2NounClauses","shs3PhrasalContext"] as const){expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);expect(naccaPilotStandards[key].source).toContain("#page=");}});

it("maps eight new SHS grade-subject groups with original practice",()=>{for(const key of ["shSS1Geography","shSS2Cohesion","shSS3Enforcement","shComp1Bits","shComp2Logic","shComp3Logic","shICT1Documents","shICT2Formula"] as const){expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);expect(naccaPilotStandards[key].source).toContain("#page=");}});

it("maps new Creative Arts and Economics practice",()=>{for(const key of ["ca4ArtIdeas","ca5EnvironmentIdeas","ca6WorldIdeas","econ1Choice","econ2Algebra","econ3Elasticity"] as const){expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);expect(naccaPilotStandards[key].source).toContain("#page=");}});

it("maps new lower-primary arts and Basic 9 nutrition indicators",()=>{for(const key of ["ca1LocalIssues","ca2CommunitySounds","ca3AfricanArtPlan","phe9BalancedDiet","phe9Water"] as const){expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);expect(naccaPilotStandards[key].source).toContain("#page=");}});

it("maps Additional Mathematics across three senior grades",()=>{for(const key of ["am1Surds","am2Recurrence","am3LineTransform"] as const){expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);expect(naccaPilotStandards[key].source).toContain("#page=");}});

it("covers distinct Agriculture and Agricultural Science grade groups",()=>{for(const key of ["ags1Misconceptions","ags2StartCrops","ags3Orchard","agr1Careers","agr2Institutions","agr3Sustainability"] as const){expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);expect(naccaPilotStandards[key].source).toContain("#page=");}});

it("maps SHS3 ICT presentation features",()=>{expect(pilotItemsFor("shICT3Slides").map(q=>q.difficulty)).toEqual([1,2]);expect(naccaPilotStandards.shICT3Slides.source).toContain("#page=71");});

it("maps six new senior literature and moral education grade groups",()=>{for(const key of ["lit1Forms","lit2FictionStructure","lit3CharacterCompare","shrme1WorkEthics","shrme2TimeUse","shrme3Leisure"] as const){expect(pilotItemsFor(key).map(q=>q.difficulty)).toEqual([1,2]);expect(naccaPilotStandards[key].source).toContain("#page=");}});
