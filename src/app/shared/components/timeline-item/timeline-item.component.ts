import { Component, input, computed } from '@angular/core';
import { ChipComponent } from '../chip/chip.component';
import { RevealDirective } from '../../directives/reveal.directive';
import { Experience } from '../../../core/models/portfolio.models';

@Component({
  selector: 'app-timeline-item',
  imports: [ChipComponent, RevealDirective],
  template: `
    <div class="timeline-item" appReveal [revealDelay]="delay()">
      <div class="timeline-dot" [class.dim]="experience().type === 'intern'">
        {{ experience().type === 'full-time' ? '💼' : '🎓' }}
      </div>
      <div class="timeline-content">
        <div class="timeline-header">
          <div class="timeline-title">
            <h3>{{ experience().role }}</h3>
            <div class="company">{{ experience().company }}</div>
          </div>
          <div class="timeline-meta">
            <div class="date">{{ experience().startDate }} – {{ experience().endDate }}</div>
            <div class="location">📍 {{ experience().location }}</div>
          </div>
        </div>
        <ul class="bullets">
          @for (b of experience().bullets; track b) {
            <li>{{ b }}</li>
          }
        </ul>
        <div class="tech-tags">
          @for (tech of experience().technologies; track tech) {
            <app-chip [label]="tech" [variant]="chipVariant(tech)" />
          }
        </div>
      </div>
    </div>
  `,
  styleUrl: './timeline-item.component.scss',
})
export class TimelineItemComponent {
  readonly experience = input.required<Experience>();
  readonly delay      = input<number>(0);

  readonly #accentSet = new Set(['ASP.NET Core','C#','EF Core','SQL Server','JWT / MSAL','Blazor','.NET 8','Postman','Serilog']);
  readonly #cyanSet   = new Set(['Angular','TypeScript','Azure DevOps','RxJS','GitLab']);

  chipVariant(tech: string): 'accent' | 'cyan' | 'default' {
    const base = tech.split(' ')[0];
    if (this.#accentSet.has(tech) || this.#accentSet.has(base)) return 'accent';
    if (this.#cyanSet.has(tech)   || this.#cyanSet.has(base))   return 'cyan';
    return 'default';
  }
}
