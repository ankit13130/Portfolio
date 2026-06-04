import { Component, input } from '@angular/core';

@Component({
  selector: 'app-chip',
  template: `<span class="chip" [class]="variant()">{{ label() }}</span>`,
  styles: [`
    .chip {
      display: inline-block;
      font-size: 0.75rem;
      font-weight: 500;
      padding: 0.25rem 0.65rem;
      border-radius: 999px;
      background: var(--bg-3);
      color: var(--text-3);
      border: 1px solid var(--border);
      white-space: nowrap;
    }
    .accent { background: var(--accent-light); color: var(--accent); border-color: transparent; }
    .cyan   { background: var(--cyan-light);   color: var(--cyan);   border-color: transparent; }
  `],
})
export class ChipComponent {
  readonly label   = input.required<string>();
  readonly variant = input<'default' | 'accent' | 'cyan'>('default');
}
