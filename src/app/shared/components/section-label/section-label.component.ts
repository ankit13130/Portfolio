import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-label',
  template: `
    <span class="section-label">
      <span aria-hidden="true">✦</span>{{ text() }}
    </span>
  `,
  styles: [`
    .section-label {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--accent);
      background: var(--accent-light);
      padding: 0.35rem 0.85rem;
      border-radius: 999px;
      margin-bottom: 1.25rem;
    }
  `],
})
export class SectionLabelComponent {
  readonly text = input.required<string>();
}
