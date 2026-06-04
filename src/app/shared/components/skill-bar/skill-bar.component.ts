import { Component, input } from '@angular/core';
import { SkillAnimateDirective } from '../../directives/skill-animate.directive';
import { Skill } from '../../../core/models/portfolio.models';

@Component({
  selector: 'app-skill-bar',
  imports: [SkillAnimateDirective],
  template: `
    <div class="skill-item">
      <div class="skill-row">
        <span class="skill-name">{{ skill().name }}</span>
        <span class="skill-level">{{ skill().level }}</span>
      </div>
      <div class="skill-bar">
        <div class="skill-fill" appSkillAnimate [proficiency]="skill().proficiency"></div>
      </div>
    </div>
  `,
  styles: [
    `
      .skill-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.35rem;
      }
      .skill-name {
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--text-2);
      }
      .skill-level {
        font-size: 0.75rem;
        color: var(--text-3);
      }
      .skill-bar {
        height: 5px;
        border-radius: 999px;
        background: var(--bg-3);
        overflow: hidden;
      }
      .skill-fill {
        height: 100%;
        border-radius: 999px;
        background: linear-gradient(90deg, var(--accent), var(--cyan));
      }
    `,
  ],
})
export class SkillBarComponent {
  readonly skill = input.required<Skill>();
}
