import { Component, inject } from '@angular/core';
import { SectionLabelComponent } from '../../shared/components/section-label/section-label.component';
import { ChipComponent } from '../../shared/components/chip/chip.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-about',
  imports: [SectionLabelComponent, ChipComponent, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  readonly data = inject(PortfolioDataService);

  readonly highlights = [
    { icon: '🔐', title: 'Security-First',      desc: 'JWT, RBAC, MSAL, Azure Key Vault & Managed Identity' },
    { icon: '⚡', title: 'Performance Tuning',   desc: 'Query optimization, stored procedures, LINQ pipelines' },
    { icon: '☁️', title: 'Cloud-Native',          desc: 'Azure Functions, App Insights, Blob Storage, CI/CD' },
    { icon: '🤝', title: 'Agile Practitioner',   desc: 'Scrum, sprint workflows, cross-functional collaboration' },
  ];

  readonly coreChips: { label: string; variant: 'accent'|'cyan'|'default' }[] = [
    { label: 'ASP.NET Core', variant: 'accent' },
    { label: 'C#',           variant: 'accent' },
    { label: 'EF Core',      variant: 'accent' },
    { label: 'Angular',      variant: 'cyan'   },
    { label: 'TypeScript',   variant: 'cyan'   },
    { label: 'SQL Server',   variant: 'default'},
    { label: 'Azure',        variant: 'default'},
    { label: 'Azure DevOps', variant: 'default'},
  ];
}
