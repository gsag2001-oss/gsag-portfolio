import { Text, tx } from '../content/models';
import { SECTIONS } from '../content/sections';
import { STORIES } from '../content/stories';
import { UI } from '../content/ui';

export type CommandAction =
  | { readonly type: 'route'; readonly commands: readonly string[]; readonly fragment?: string }
  | { readonly type: 'file'; readonly href: string }
  | { readonly type: 'theme' | 'lang' | 'tour' | 'bell' };

export interface Command {
  readonly id: string;
  readonly group: Text;
  readonly label: Text;
  readonly keywords: string;
  readonly action: CommandAction;
}

export function buildCommands(): readonly Command[] {
  const go = (id: string, label: Text, commands: string[], fragment?: string): Command => ({
    id,
    group: UI.navigate,
    label,
    keywords: fragment ?? commands.join(' '),
    action: { type: 'route', commands, fragment },
  });
  const act = (id: string, label: Text, action: CommandAction, keywords: string): Command => ({
    id,
    group: UI.actions,
    label,
    keywords,
    action,
  });
  return [
    go('home', UI.home, ['/']),
    ...SECTIONS.map((s) => go(s.id, s.nav, ['/'], s.id)),
    go('album', UI.albumTitle, ['/album']),
    ...STORIES.map<Command>((story) => ({
      id: `story-${story.slug}`,
      group: tx('Stories', 'കഥകൾ'),
      label: story.title,
      keywords: `${story.slug} ${story.when.en} ${story.facets.join(' ')}`,
      action: { type: 'route', commands: ['/stories', story.slug] },
    })),
    act('tour', UI.startTour, { type: 'tour' }, 'tour guide narration'),
    act('lang', UI.toggleLang, { type: 'lang' }, 'language malayalam english ഭാഷ'),
    act('theme', UI.toggleTheme, { type: 'theme' }, 'theme dark light'),
    act('bell', UI.ringBell, { type: 'bell' }, 'bell മണി'),
    act('form', UI.form, { type: 'file', href: 'G-SAG_Membership_Form.pdf' }, 'pdf form join'),
  ];
}

/** Every query word must appear in either language's label or in the keywords. */
export function filterCommands(commands: readonly Command[], query: string): readonly Command[] {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return commands.filter((c) => {
    const hay = `${c.label.en} ${c.label.ml} ${c.group.en} ${c.keywords}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}
