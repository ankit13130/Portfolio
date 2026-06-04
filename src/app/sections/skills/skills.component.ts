import { Component, inject } from '@angular/core';
import { SectionLabelComponent } from '../../shared/components/section-label/section-label.component';
import { SkillBarComponent } from '../../shared/components/skill-bar/skill-bar.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

const subtitles: Record<string, string> = {
  backend: 'Core .NET expertise',
  frontend: 'Angular & web stack',
  cloud: 'Azure-first deployment',
  databases: 'Data & developer tools',
};

@Component({
  selector: 'app-skills',
  imports: [SectionLabelComponent, SkillBarComponent, RevealDirective],
  template: `
    <section id="skills" class="skills-section">
      <app-section-label text="Technical Skills" />
      <h2 appReveal>Full Stack Proficiency</h2>
      <p appReveal [revealDelay]="100" class="subtitle">
        A curated breakdown of my technical toolkit — from backend architecture to cloud
        infrastructure.
      </p>
      <div class="skills-grid">
        @for (cat of data.skillCategories; track cat.id; let i = $index) {
          <div class="skill-category" appReveal [revealDelay]="i * 80">
            <div class="cat-header">
              <div class="cat-icon" [class]="cat.colorClass" aria-hidden="true">{{ cat.icon }}</div>
              <div>
                <h3>{{ cat.label }}</h3>
                <p class="cat-sub">{{ subtitle(cat.id) }}</p>
              </div>
            </div>
            <div class="skill-list">
              @for (skill of cat.skills; track skill.name) {
                <app-skill-bar [skill]="skill" />
              }
            </div>
          </div>
        }
      </div>
    </section>
  `,
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  readonly data = inject(PortfolioDataService);
  subtitle(id: string): string {
    return subtitles[id] ?? '';
  }
}
