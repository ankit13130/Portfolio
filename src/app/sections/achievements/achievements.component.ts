import { Component, inject } from '@angular/core';
import { SectionLabelComponent } from '../../shared/components/section-label/section-label.component';
import { CertCardComponent } from '../../shared/components/cert-card/cert-card.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-achievements',
  imports: [SectionLabelComponent, CertCardComponent, RevealDirective],
  template: `
    <section id="achievements" class="achievements-section">
      <app-section-label text="Achievements" />
      <h2 appReveal>Certifications & Highlights</h2>
      <p appReveal [revealDelay]="100" class="subtitle">
        Industry-recognized credentials and key professional contributions showcasing continuous learning.
      </p>
      <div class="achievements-grid">
        <div>
          <h3 class="col-label">Key Contributions</h3>
          <div class="achievement-list">
            @for (item of data.achievements; track item.id; let i = $index) {
              <div class="achievement-item" appReveal [revealDelay]="i * 80">
                <div class="a-icon" aria-hidden="true">{{ item.icon }}</div>
                <div>
                  <h4>{{ item.title }}</h4>
                  <p>{{ item.description }}</p>
                </div>
              </div>
            }
          </div>
        </div>
        <div>
          <h3 class="col-label">Certifications</h3>
          <div class="cert-list">
            @for (cert of data.certifications; track cert.id; let i = $index) {
              <div appReveal [revealDelay]="i * 60">
                <app-cert-card [cert]="cert" />
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './achievements.component.scss',
})
export class AchievementsComponent {
  readonly data = inject(PortfolioDataService);
}
