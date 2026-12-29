import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PHOTOS } from '../../content/photos';
import { HIGHLIGHTS, SCHOOL } from '../../content/school';
import { UI } from '../../content/ui';
import { BellService } from '../../core/bell.service';
import { I18nService } from '../../core/i18n.service';
import { TourService } from '../../core/tour.service';
import { Picture } from '../../shared/picture';

/**
 * Morning assembly: the school, seen twice. A "time lens" wipes between the
 * watercolour and the photograph of the same tiled building.
 */
@Component({
  selector: 'app-hero-section',
  imports: [Picture, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss',
})
export class HeroSection {
  protected readonly ui = UI;
  protected readonly school = SCHOOL;
  protected readonly highlights = HIGHLIGHTS;
  protected readonly painting = PHOTOS.painting;
  protected readonly photo = PHOTOS.school;
  protected readonly t = inject(I18nService).t;
  protected readonly bell = inject(BellService);
  protected readonly tour = inject(TourService);
  /** How much of the painting shows, in percent. */
  protected readonly lens = signal(58);
  /** Leaves drifting down over the picture. */
  protected readonly leaves = [8, 22, 37, 55, 68, 81, 93];
}
