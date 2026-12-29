import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionHead } from '../../shared/section-head';
import { JoinForm } from './join-form';

@Component({
  selector: 'app-join-section',
  imports: [SectionHead, JoinForm],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="join" aria-labelledby="join-title">
      <div class="container narrow">
        <app-section-head id="join" />
        <app-join-form />
      </div>
    </section>
  `,
  styles: `
    .narrow {
      max-width: 48rem;
    }
  `,
})
export class JoinSection {}
