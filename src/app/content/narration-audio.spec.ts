import { existsSync } from 'node:fs';
import { splitSentences } from '../core/speech';
import { NARRATION_CLIPS } from './narration-audio';
import { ASSEMBLY, SECTIONS } from './sections';

describe('recorded Malayalam narration', () => {
  const sentences = [ASSEMBLY, ...SECTIONS].flatMap((stop) => splitSentences(stop.narration.ml));

  it('has a clip for every sentence (run `npm run narration` after editing the text)', () => {
    expect(sentences.filter((sentence) => !NARRATION_CLIPS.has(sentence))).toEqual([]);
  });

  it('ships every clip it names', () => {
    const missing = [...NARRATION_CLIPS.values()].filter(
      (file) => !existsSync(`public/audio/ml/${file}`),
    );
    expect(missing).toEqual([]);
  });
});
