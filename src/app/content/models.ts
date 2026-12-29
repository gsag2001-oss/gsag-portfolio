/**
 * Content model. Every visible string is a `Text`: both languages are required,
 * so the compiler rejects copy that has not been translated.
 */
export interface Text {
  readonly en: string;
  readonly ml: string;
}

export type Lang = keyof Text;

export const tx = (en: string, ml: string): Text => ({ en, ml });

export interface Photo {
  /** File name stem in `public/img/`, served as `<name>-640.webp` and `<name>-1280.webp`. */
  readonly name: string;
  readonly width: number;
  readonly height: number;
  readonly alt: Text;
}

export type Facet = 'arts' | 'academics' | 'community' | 'heritage';

export type Figure =
  | { readonly kind: 'flow'; readonly caption: Text; readonly steps: readonly Text[] }
  | {
      readonly kind: 'chips';
      readonly caption: Text;
      readonly hub: Text;
      readonly chips: readonly Text[];
    };

export interface Block {
  readonly id: string;
  readonly title: Text;
  readonly paragraphs: readonly Text[];
  readonly points?: readonly Text[];
}

export interface Story {
  readonly slug: string;
  readonly title: Text;
  readonly tagline: Text;
  /** Short "when" line, e.g. a date or year. */
  readonly when: Text;
  readonly facets: readonly Facet[];
  readonly accent: string;
  readonly cover: Photo;
  readonly blocks: readonly Block[];
  readonly gallery: readonly Photo[];
  readonly figure?: Figure;
}
