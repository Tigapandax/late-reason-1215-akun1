// thinking: One line, max 200 chars: funniest reason for being late today, unexpected/memorable/vivid, no setup. Skip traffic/alarm-clock cliches. A neighbor's parrot that learned the alarm sound and kept "snoozing" the narrator from the balcony is a vivid image with a built-in culprit and a power dynamic (the bird owns the building) — memorable in one breath, 120-180 chars.
import { mkdirSync, writeFileSync } from "node:fs";

// thinking_revised: Sharpened the ending from the simile "like it owned the building" to the escalation "snoozed me three times, and now runs the building" — a specific count plus a promotion for the parrot makes the image stickier. Still one line, now 131 chars.
const entry = "I was late because my neighbor's parrot learned my alarm sound, snoozed me from the balcony three times, and now runs the building.";

const chars = [...entry].length;
if (chars < 1 || chars > 200) throw new Error(`entry length ${chars} outside gate 1-200`);
if (entry.includes("\n")) throw new Error("entry must be a single line");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`wrote /output/entry.txt (${chars} chars)`);
