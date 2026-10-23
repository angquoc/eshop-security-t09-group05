// Copy to scripts/generate-<name>-audio.ts and set NAME. Run: npx tsx scripts/generate-<name>-audio.ts
// Writes public/audio/<NAME>/<id>.mp3, manifest.json and src/<NAME>/audioData.ts.
import { generateTopicVoices } from "./generate-tts";
import { plan } from "../src/T09Demo/plan";

const NAME = "T09Demo";

generateTopicVoices(
  NAME,
  plan.map((s) => ({ id: s.id, text: s.narration, language: "en" })),
).catch((e) => {
  console.error(e);
  process.exit(1);
});
