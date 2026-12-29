import { existsSync } from 'node:fs';
import { CIRCLE, JOIN_STEPS, PILLARS, ROLL, STRENGTHS } from './community';
import { PHOTOS } from './photos';
import { HIGHLIGHTS, age, SCHOOL } from './school';
import { ASSEMBLY, SECTIONS } from './sections';
import { FACETS, STORIES, findStory, nextStory } from './stories';
import { MILESTONES } from './timeline';
import { UI } from './ui';

/** Collects every `{ en, ml }` pair reachable from a value. */
function texts(value: unknown): { en: string; ml: string }[] {
  if (!value || typeof value !== 'object') return [];
  const record = value as Record<string, unknown>;
  if (typeof record['en'] === 'string' && typeof record['ml'] === 'string') {
    return [record as unknown as { en: string; ml: string }];
  }
  return Object.values(record).flatMap(texts);
}

const all = texts([
  UI,
  STORIES,
  SECTIONS,
  ASSEMBLY,
  FACETS,
  CIRCLE,
  ROLL,
  PILLARS,
  JOIN_STEPS,
  STRENGTHS,
  MILESTONES,
  HIGHLIGHTS,
  SCHOOL,
  PHOTOS,
]);

describe('content', () => {
  it('has both languages for every string', () => {
    for (const text of all) {
      expect(text.en.trim(), text.ml).not.toBe('');
      expect(text.ml.trim(), text.en).not.toBe('');
    }
  });

  it('writes Malayalam copy in Malayalam script', () => {
    // Years, acronyms used as-is, and the button that offers English.
    const allowed = new Set(['2026', '2014', 'English']);
    const latinOnly = all.filter((t) => !/[\u0D00-\u0D7F]/.test(t.ml) && !allowed.has(t.ml));
    expect(latinOnly.map((t) => t.ml)).toEqual([]);
  });

  it('has unique stories that resolve and cycle', () => {
    expect(new Set(STORIES.map((s) => s.slug)).size).toBe(STORIES.length);
    expect(findStory('nope')).toBeUndefined();
    expect(nextStory(STORIES.at(-1)!.slug)).toBe(STORIES[0]);
  });

  it('only links to stories that exist', () => {
    const links = [...CIRCLE, ...PILLARS, ...MILESTONES].flatMap((x) => (x.story ? [x.story] : []));
    for (const slug of links) expect(findStory(slug), slug).toBeDefined();
  });

  it('ships both sizes of every photograph', () => {
    for (const photo of Object.values(PHOTOS)) {
      for (const size of [640, 1280]) {
        expect(existsSync(`public/img/${photo.name}-${size}.webp`), photo.name).toBe(true);
      }
    }
  });

  it('agrees with itself about the school’s age', () => {
    expect(age(SCHOOL.asOf)).toBe(112);
    expect(HIGHLIGHTS[0].value).toBe('112');
  });
});
