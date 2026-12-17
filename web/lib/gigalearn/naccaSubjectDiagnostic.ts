import { naccaPilotStandards, pilotItemsFor, type PilotItem, type PilotKey } from "./naccaPilot";

export function subjectDiagnosticItems(level: string, subject: string): PilotItem[] {
  const mappings = (Object.keys(naccaPilotStandards) as PilotKey[])
    .filter(key => naccaPilotStandards[key].level === level && naccaPilotStandards[key].subject === subject);
  return mappings.flatMap(key => {
    const items = pilotItemsFor(key);
    const first = items.find(item => item.difficulty === 2) ?? items[0];
    return first ? [first] : [];
  });
}

export function subjectDiagnosticSummary(items: readonly PilotItem[], choices: Readonly<Record<string, number>>) {
  return items.map(item => {
    const selection = choices[item.id];
    const answered = Number.isInteger(selection) && selection >= 0 && selection < item.options.length;
    return {
      item,
      mapping: naccaPilotStandards[item.mapping],
      answered,
      correct: answered && selection === item.answer,
    };
  });
}
