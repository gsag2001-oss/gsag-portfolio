import { pauseAfter, rankVoices, splitSentences, toSpoken } from './speech';

const voice = (name: string, lang: string) => ({
  name,
  lang,
  voiceURI: name,
  localService: true,
  default: false,
});

describe('speech helpers', () => {
  it('offers only voices of the requested language', () => {
    const voices = [voice('Samantha', 'en-US'), voice('Sobhana', 'ml-IN'), voice('Hans', 'de-DE')];
    expect(rankVoices(voices, 'ml').map((v) => v.name)).toEqual(['Sobhana']);
    expect(rankVoices(voices).map((v) => v.name)).toEqual(['Samantha']);
  });

  it('splits Malayalam and English into sentences', () => {
    expect(splitSentences('സ്വാഗതം. ഇത് സ്കൂൾ ആണ്.')).toHaveLength(2);
    expect(splitSentences('Welcome home. This is G-SAG.')).toHaveLength(2);
  });

  it('spells out acronyms and pauses after questions', () => {
    expect(toSpoken('The PTA and G-SAG')).toBe('The P T A and G sag');
    expect(pauseAfter('Ready?')).toBeGreaterThan(pauseAfter('Ready.'));
  });
});
