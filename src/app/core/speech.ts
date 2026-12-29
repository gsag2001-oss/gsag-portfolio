/**
 * Helpers that prepare text for the browser's speech synthesis: a small
 * pronunciation lexicon, sentence splitting for natural pauses, and voice
 * ranking so the clearest installed voice is used by default.
 */

/** Reading pace, as offered to visitors. */
export type Pace = 'relaxed' | 'natural' | 'brisk';

export const PACES: readonly {
  readonly value: Pace;
  readonly rate: number;
}[] = [
  { value: 'relaxed', rate: 0.88 },
  { value: 'natural', rate: 0.97 },
  { value: 'brisk', rate: 1.08 },
];

export function rateFor(pace: Pace): number {
  return PACES.find((option) => option.value === pace)?.rate ?? 0.97;
}

/** Terms a speech engine would otherwise mispronounce. */
const LEXICON: readonly (readonly [RegExp, string])[] = [
  [/\bG-SAG\b/g, 'G sag'],
  [/\bSSLC\b/g, 'S S L C'],
  [/\bPTA\b/g, 'P T A'],
  [/\bMPTA\b/g, 'M P T A'],
  [/\bSMC\b/g, 'S M C'],
  [/\bMLA\b/g, 'M L A'],
];

/** Rewrites display text into text that reads aloud naturally. */
export function toSpoken(text: string): string {
  let spoken = text
    // Ranges and approximations: "16–20" → "16 to 20", "~99%" → "about 99%".
    .replace(/(\d)\s*[–-]\s*(\d)/g, '$1 to $2')
    .replace(/~\s*(\d)/g, 'about $1')
    // "40+" → "40-plus".
    .replace(/(\d)\+/g, '$1-plus')
    // An em dash is a breath, not a word.
    .replace(/\s*—\s*/g, ', ')
    .replace(/\s*&\s*/g, ' and ')
    // Arrows and other symbols are visual only.
    .replace(/[←→↗·]/g, ' ');
  for (const [pattern, replacement] of LEXICON) spoken = spoken.replace(pattern, replacement);
  // Any remaining slash joins alternatives: "UAT/Production" → "… and Production".
  spoken = spoken.replace(/\s*\/\s*/g, ' and ');
  return spoken.replace(/\s{2,}/g, ' ').trim();
}

/** Splits text into sentences, so each can be spoken with a pause after it. */
export function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?…])\s+(?=["“‘'(]?(?:[A-Z0-9]|\p{Script=Malayalam}))/u)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

/** The pause, in milliseconds, after a sentence — slightly longer after a question. */
export function pauseAfter(sentence: string): number {
  if (/\?["”’')]?$/.test(sentence)) return 480;
  if (/!["”’')]?$/.test(sentence)) return 420;
  return 380;
}

/** The parts of a voice the ranking needs. */
export type VoiceInfo = Pick<
  SpeechSynthesisVoice,
  'name' | 'lang' | 'voiceURI' | 'localService' | 'default'
>;

/** Names used by high-quality voices: Edge "Online (Natural)", Apple "Premium"/"Enhanced", … */
const QUALITY = /\b(natural|neural|premium|enhanced|online)\b/i;
/** Well-regarded standard voices on common platforms. */
const GOOD =
  /\b(google|siri|samantha|daniel|karen|moira|tessa|serena|rishi|veena|aria|jenny|guy|sonia|ryan|libby|neerja|prabhat)\b/i;
/** Novelty, robotic or legacy voices that should never be picked automatically. */
const POOR =
  /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|deranged|hysterical|fred|junior|ralph|kathy|princess|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|espeak)\b/i;

function score(voice: VoiceInfo): number {
  const lang = voice.lang.replace('_', '-').toLowerCase();
  let points = 0;
  if (QUALITY.test(voice.name)) points += 40;
  if (GOOD.test(voice.name)) points += 20;
  if (POOR.test(voice.name)) points -= 60;
  if (lang === 'en-in') points += 12;
  else if (lang === 'en-gb' || lang === 'en-us') points += 8;
  else points += 4;
  // Network voices are usually neural.
  if (!voice.localService) points += 6;
  if (voice.default) points += 2;
  return points;
}

/** Voices for one language, clearest first. */
export function rankVoices<T extends VoiceInfo>(voices: readonly T[], language = 'en'): T[] {
  return voices
    .filter((voice) => voice.lang.replace('_', '-').toLowerCase().split('-')[0] === language)
    .map((voice, index) => ({ voice, index, points: score(voice) }))
    .sort((a, b) => b.points - a.points || a.index - b.index)
    .map(({ voice }) => voice);
}
