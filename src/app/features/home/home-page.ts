import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { SCHOOL } from '../../content/school';
import { ASSEMBLY } from '../../content/sections';
import { UI } from '../../content/ui';
import { I18nService } from '../../core/i18n.service';
import { SeoService, absoluteUrl } from '../../core/seo.service';
import { CircleMap } from './circle-map';
import { HeroSection } from './hero-section';
import { HistorySection } from './history-section';
import { JoinSection } from './join-section';
import { MemoriesSection } from './memories-section';
import { PillarsSection } from './pillars-section';
import { ReportCard } from './report-card';
import { StoriesSection } from './stories-section';
import { TourPanel } from './tour-panel';

/** The school day, period by period, with an optional guided tour. */
@Component({
  selector: 'app-home-page',
  imports: [
    HeroSection,
    HistorySection,
    StoriesSection,
    MemoriesSection,
    PillarsSection,
    CircleMap,
    ReportCard,
    JoinSection,
    TourPanel,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero-section />
    <app-history-section />
    <app-stories-section />
    <app-memories-section />
    <app-pillars-section />
    <app-circle-map />
    <app-report-card />
    <app-join-section />
    <app-tour-panel />
  `,
})
export class HomePage {
  constructor() {
    const seo = inject(SeoService);
    const i18n = inject(I18nService);
    effect(() =>
      seo.update({
        description: `${i18n.t(SCHOOL.groupName)} — ${i18n.t(SCHOOL.name)}, ${i18n.t(SCHOOL.place)}. ${i18n.t(UI.heroLine)}`,
        path: '/',
        locale: i18n.lang() === 'ml' ? 'ml_IN' : 'en_IN',
        keywords: [SCHOOL.brand, SCHOOL.name.en, SCHOOL.name.ml, ASSEMBLY.nav.en],
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: SCHOOL.groupName.en,
          alternateName: [SCHOOL.brand, SCHOOL.groupName.ml],
          url: absoluteUrl('/'),
          parentOrganization: { '@type': 'HighSchool', name: SCHOOL.name.en },
        },
      }),
    );
  }
}
