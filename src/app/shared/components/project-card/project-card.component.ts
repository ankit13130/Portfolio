import { Component, input } from '@angular/core';
import { ChipComponent } from '../chip/chip.component';
import { RevealDirective } from '../../directives/reveal.directive';
import { Project } from '../../../core/models/portfolio.models';

@Component({
  selector: 'app-project-card',
  imports: [ChipComponent, RevealDirective],
  template: `
    <div class="project-card" appReveal [revealDelay]="delay()">
      <div class="project-number">{{ project().index }} · {{ project().date }}</div>
      <h3>{{ project().title }}</h3>
      <p class="project-desc">{{ project().description }}</p>
      <ul class="highlights">
        @for (h of project().highlights; track h) {
          <li>{{ h }}</li>
        }
      </ul>
      <div class="project-footer">
        <div class="tech-tags">
          @for (tech of project().technologies; track tech) {
            <app-chip [label]="tech" [variant]="chipVariant(tech)" />
          }
        </div>
        @if (project().githubUrl) {
          <a [href]="project().githubUrl" class="project-link" target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        }
      </div>
    </div>
  `,
  styleUrl: './project-card.component.scss',
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
  readonly delay   = input<number>(0);

  readonly #accentSet = new Set(['ASP.NET Core','ASP.NET','C#','Blazor','SQL Server','GitHub API','LLM Integration','RAG']);
  readonly #cyanSet   = new Set(['Angular','TypeScript','Next.js','Tailwind CSS','Qdrant']);

  chipVariant(tech: string): 'accent' | 'cyan' | 'default' {
    if (this.#accentSet.has(tech)) return 'accent';
    if (this.#cyanSet.has(tech))   return 'cyan';
    return 'default';
  }
}
