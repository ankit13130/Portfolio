import { Component, inject } from '@angular/core';
import { SectionLabelComponent } from '../../shared/components/section-label/section-label.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

@Component({
  selector: 'app-contact',
  imports: [SectionLabelComponent, RevealDirective],
  template: `
    <section id="contact" class="contact-section">
      <div class="contact-inner">
        <app-section-label text="Let's Connect" />
        <h2 appReveal>Ready to build something great?</h2>
        <p appReveal [revealDelay]="100">
          I'm actively looking for .NET Full Stack Developer opportunities. Whether you have a role
          to fill or a problem to solve — I'd love to hear from you.
        </p>
        <div class="contact-links" appReveal [revealDelay]="200">
          @for (link of contactLinks; track link.label) {
            <a [href]="link.href" class="contact-card"
               [attr.target]="link.external ? '_blank' : null"
               [attr.rel]="link.external ? 'noopener noreferrer' : null">
              <span class="cc-icon" aria-hidden="true">{{ link.icon }}</span>
              <span>{{ link.label }}</span>
            </a>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private readonly data = inject(PortfolioDataService);

  readonly contactLinks = [
    { label: this.data.email,  href: `mailto:${this.data.email}`, icon: '✉️', external: false },
    { label: this.data.phone,  href: `tel:${this.data.phone.replace(/\s/g,'')}`, icon: '📱', external: false },
    { label: 'LinkedIn Profile', href: this.data.socialLinks.find(s => s.label === 'LinkedIn')?.url ?? '#', icon: '🔗', external: true },
    { label: 'GitHub Profile',   href: this.data.socialLinks.find(s => s.label === 'GitHub')?.url  ?? '#', icon: '⌥', external: true },
  ];
}
