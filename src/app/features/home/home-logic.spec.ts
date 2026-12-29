import { buildCommands, filterCommands } from '../../layout/commands';
import { batchFacts } from './history-section';
import { batchYear, composeApplication } from './join-form';
import { searchStories } from './stories-section';
import { FormControl } from '@angular/forms';

describe('story search', () => {
  it('matches in either language and narrows by theme', () => {
    expect(searchStories(null, 'thirike').length).toBeGreaterThan(0);
    expect(searchStories(null, 'തിരികെ')[0].slug).toBe('thirike');
    expect(searchStories('arts', '').every((s) => s.facets.includes('arts'))).toBe(true);
    expect(searchStories(null, 'zzzz')).toEqual([]);
  });
});

describe('batch finder', () => {
  it('works out the school’s age and the next milestone', () => {
    expect(batchFacts(2002, 2026)).toMatchObject({ schoolAge: 88, since: 24 });
    expect(batchFacts(2002, 2026).next?.year).toBe(2014);
    expect(batchFacts(2026, 2026).next).toBeUndefined();
  });
});

describe('membership application', () => {
  it('accepts only years the school existed', () => {
    const check = (value: string) => batchYear(new FormControl(value, { nonNullable: true }));
    expect(check('2002')).toBeNull();
    expect(check('1900')).not.toBeNull();
    expect(check('3000')).not.toBeNull();
    expect(check('abc')).not.toBeNull();
  });

  it('composes in the chosen language and leaves out empty fields', () => {
    const value = { name: 'Anu', batch: '2002', phone: '9000000000', place: 'Dubai', memory: '' };
    expect(composeApplication(value, 'en')).toContain('Your name: Anu');
    expect(composeApplication(value, 'ml')).toContain('നിങ്ങളുടെ പേര്: Anu');
    expect(composeApplication(value, 'en')).not.toContain('memory');
  });
});

describe('command palette', () => {
  it('finds commands by English or Malayalam words', () => {
    const commands = buildCommands();
    expect(filterCommands(commands, 'album')[0].id).toBe('album');
    expect(filterCommands(commands, 'ആൽബം')[0].id).toBe('album');
    expect(filterCommands(commands, '')).toHaveLength(commands.length);
  });
});
