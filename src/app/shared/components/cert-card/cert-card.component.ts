import { Component, input } from '@angular/core';
import { Certification } from '../../../core/models/portfolio.models';

@Component({
  selector: 'app-cert-card',
  template: `
    <div class="cert-card">
      <div class="cert-badge">{{ cert().icon }}</div>
      <div class="cert-info">
        <h4>{{ cert().title }}</h4>
        <p>{{ cert().issuer }}</p>
      </div>
    </div>
  `,
  styles: [`
    .cert-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1rem 1.25rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      box-shadow: var(--shadow-sm);
      transition: transform 0.2s;
      &:hover { transform: translateX(3px); }
    }
    .cert-badge {
      width: 36px; height: 36px;
      border-radius: var(--radius-sm);
      background: var(--accent-light);
      display: flex; align-items: center; justify-content: center;
      font-size: 1rem; flex-shrink: 0;
    }
    h4 { font-size: 0.85rem; font-weight: 600; color: var(--text); font-family: var(--font-display); }
    p  { font-size: 0.75rem; color: var(--text-3); margin: 0; }
  `],
})
export class CertCardComponent {
  readonly cert = input.required<Certification>();
}
