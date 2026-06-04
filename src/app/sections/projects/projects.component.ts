import { Component, inject } from '@angular/core';
import { SectionLabelComponent } from '../../shared/components/section-label/section-label.component';
import { ProjectCardComponent } from '../../shared/components/project-card/project-card.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-projects',
  imports: [SectionLabelComponent, ProjectCardComponent, RevealDirective],
  template: `
    <section id="projects" class="section-pad">
      <app-section-label text="Projects" />
      <h2 appReveal>Featured Work</h2>
      <p appReveal [revealDelay]="100" class="subtitle">
        Real projects built with production-quality standards — from AI-powered code review
        to enterprise banking platforms.
      </p>
      <div class="projects-grid">
        @for (p of data.projects; track p.id; let i = $index) {
          <app-project-card [project]="p" [delay]="i * 80" />
        }
      </div>
    </section>
  `,
  styles: [`
    .section-pad { padding: clamp(4rem,8vw,7rem) clamp(1.5rem,8vw,12rem); }
    h2 { font-family:var(--font-display); font-size:clamp(1.75rem,3.5vw,2.5rem); font-weight:700; line-height:1.2; letter-spacing:-0.02em; color:var(--text); }
    .subtitle { color:var(--text-2); margin-top:.75rem; max-width:560px; line-height:1.75; }
    .projects-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:1.5rem; margin-top:3rem; }
  `],
})
export class ProjectsComponent {
  readonly data = inject(PortfolioDataService);
}
