import type { PilotKey } from "./naccaPilot";

export type GuidedCurriculumTask = {
  mapping: PilotKey;
  title: string;
  instructions: readonly string[];
  observation: readonly string[];
};

/** Teacher/partner-observed performance, never automatically graded as mastery. */
export const guidedCurriculumTasks: readonly GuidedCurriculumTask[] = [
  {mapping:"kgCount1",title:"Match the pictures",instructions:["With a caregiver, draw two eyes and two ears on separate cards.","Put pictures of matching quantities together.","Point to a number card and say the number."],observation:["Matches groups of equal size.","Counts each picture once.","Connects the count to the correct numeral."]},
  {mapping:"kgCount2",title:"Make matching sets",instructions:["Draw a hand with five fingers on paper.","Make a group of five large paper counters.","Make another group of five marks and explain how the groups match."],observation:["Builds equal groups.","Counts up to five.","Matches each group to the same numeral."]},
  {mapping:"kgSounds",title:"Hear, say and write",instructions:["Ask an adult to model the first sound in nose, leg and hand.","Say each word and point to the letter for its first sound.","Trace the letters on paper, then try writing the words with help."],observation:["Identifies the target letter sound.","Attempts to say it without an added vowel.","Attempts the corresponding letter and word formation."]},
  {mapping:"cyclicMovement",title:"Find repeating motion",instructions:["Observe a clock with a second hand or an adult-controlled swinging object.","Draw three successive positions.","Explain what repeats and predict the next position."],observation:["Recognises repeated movement.","Shows the sequence in a drawing.","Predicts a position and explains the pattern."]},
  {mapping:"dayNight",title:"Keep a sky diary",instructions:["With an adult, observe the sky at different times without looking directly at the Sun.","Draw the objects seen in two overlapping groups for day and night.","Explain which objects appear in both groups."],observation:["Records actual observations.","Classifies objects consistently.","Explains a similarity or difference."]},
  {mapping:"plantWater",title:"Observe water from leaves",instructions:["Ask a teacher to supervise two clear containers, one with clean leaves and one without.","Compare visible droplets after a short observation period.","Draw the observations and explain a possible source of water."],observation:["Records observations from both containers.","Compares the results.","Explains moisture release and condensation without claiming more than the evidence supports."]},
  {mapping:"realClosure",title:"Investigate closure",instructions:["Choose the whole numbers, integers and rational numbers.","For each set, test addition, subtraction, multiplication and division with examples and counterexamples; exclude division by zero.","Explain why a counterexample is enough to disprove closure, and justify cases that are closed."],observation:["Uses valid examples and counterexamples.","Distinguishes examples from proof.","States the operation and number set precisely."]},
  {mapping:"realRational",title:"Explore decimal patterns",instructions:["Convert 3/8 and 5/6 into decimals by long division.","Explain why the remainders terminate or repeat.","Contrast these decimals with an irrational number and justify the classification."],observation:["Computes each decimal accurately.","Explains the role of repeating remainders.","Distinguishes nonrecurring infinite decimals from terminating or recurring decimals."]},
  {mapping:"water",title:"Draw the water cycle",instructions:["Sketch a pond, clouds, a hillside and a plant.","Use arrows to show evaporation, condensation, precipitation, collection and transpiration.","Explain how water can return to the starting point."],observation:["Labels relevant processes.","Connects the processes logically.","Explains repeated circulation."]},
  {mapping:"summary7",title:"Write a summary",instructions:["Choose a short original passage from the teacher.","Underline the key ideas and cross out unrelated details.","Write a concise summary in your own words and compare it with the original."],observation:["Identifies essential information.","Preserves the original meaning.","Uses own words concisely."]},
];
