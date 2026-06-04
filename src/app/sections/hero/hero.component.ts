import { Component, inject, computed } from '@angular/core';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  readonly data = inject(PortfolioDataService);

  readonly linkedinUrl = computed(() =>
    this.data.socialLinks.find(s => s.label === 'LinkedIn')?.url ?? '#'
  );
  readonly githubUrl = computed(() =>
    this.data.socialLinks.find(s => s.label === 'GitHub')?.url ?? '#'
  );
}
