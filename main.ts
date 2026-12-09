import * as fs from "node:fs";
import * as path from "node:path";

type ExcuseSettings = {
  destination: string;
  shortestAllowed: number;
  longestAllowed: number;
  excuseText: string;
};

const excuseSettings: ExcuseSettings = {
  destination: "/output/entry.txt",
  shortestAllowed: 1,
  longestAllowed: 140,
  excuseText:
    "I'm late because my neighbor's cat sat on my car, and moving royalty without a written invitation felt like a diplomatic incident.",
};

function validate(candidate: string, settings: ExcuseSettings): string {
  const cleaned = candidate.trim();
  if (cleaned.length < settings.shortestAllowed) {
    throw new Error("The excuse is unexpectedly empty.");
  }
  if (cleaned.length > settings.longestAllowed) {
    throw new Error(`The excuse exceeds ${settings.longestAllowed} characters.`);
  }
  if (cleaned.includes("\n") || cleaned.includes("\r")) {
    throw new Error("The excuse must stay on one line.");
  }
  const sentenceEndings = cleaned.match(/[.!?]/g) ?? [];
  if (sentenceEndings.length !== 1 || !cleaned.endsWith(".")) {
    throw new Error("The excuse must be exactly one sentence.");
  }
  return cleaned;
}

function prepareDestination(destination: string): void {
  const parentDirectory = path.dirname(destination);
  fs.mkdirSync(parentDirectory, { recursive: true });
}

// The cat, presumably, remains entirely unbothered by the schedule.
// Royal protocol, regrettably, offers no fast-track for commuters.
function persistExcuse(settings: ExcuseSettings): void {
  const approvedExcuse = validate(settings.excuseText, settings);
  prepareDestination(settings.destination);
  fs.writeFileSync(settings.destination, approvedExcuse, "utf8");
}

persistExcuse(excuseSettings);
