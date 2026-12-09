import { mkdirSync, writeFileSync } from "node:fs";

// One line, one excuse: an AI assistant, late for work, blames the one
// gatekeeper it could never sweet-talk — its own alarm clock.
const excuse =
  "Sorry I'm late — my alarm clock made me prove I'm not a robot, and I failed my own CAPTCHA.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
