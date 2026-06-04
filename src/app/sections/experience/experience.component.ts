import { Component, inject } from '@angular/core';
import { SectionLabelComponent } from '../../shared/components/section-label/section-label.component';
import { TimelineItemComponent } from '../../shared/components/timeline-item/timeline-item.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-experience',
  imports: [SectionLabelComponent, TimelineItemComponent, RevealDirective],
  template: `
    <section id="experience" class="section-pad">
      <app-section-label text="Experience" />
      <h2 appReveal>My Professional Journey</h2>
      <p appReveal [revealDelay]="100" class="subtitle">
        Building real-world enterprise software from day one, with growing responsibilities
        in architecture, cloud, and full-stack delivery.
      </p>
      <div class="timeline" role="list">
        @for (exp of data.experiences; track exp.id; let i = $index) {
          <app-timeline-item [experience]="exp" [delay]="i * 100" role="listitem" />
        }
      </div>
    </section>
  `,
  styles: [`
    .section-pad { padding: clamp(4rem,8vw,7rem) clamp(1.5rem,8vw,12rem); }
    h2 { font-family:var(--font-display); font-size:clamp(1.75rem,3.5vw,2.5rem); font-weight:700; line-height:1.2; letter-spacing:-0.02em; color:var(--text); }
    .subtitle { color:var(--text-2); margin-top:.75rem; max-width:560px; line-height:1.75; }
    .timeline {
      position: relative; margin-top: 3rem;
      &::before {
        content:''; position:absolute; left:18px; top:0; bottom:0; width:2px;
        background:linear-gradient(to bottom, var(--accent), var(--cyan), transparent); border-radius:2px;
      }
    }
  `],
})
export class ExperienceComponent {
  readonly data = inject(PortfolioDataService);
}
