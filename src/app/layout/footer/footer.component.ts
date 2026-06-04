import { Component, inject } from '@angular/core';
import { ScrollService } from '../../core/services/scroll.service';

@Component({
  selector: 'app-footer',
  template: `
    <footer>
      <div class="copy">© {{ year }} <span>Ankit Gupta</span> — .NET Full Stack Developer, Surat</div>
      <nav class="links" aria-label="Footer navigation">
        @for (l of links; track l.id) {
          <a [href]="'#' + l.id" (click)="go($event, l.id)">{{ l.label }}</a>
        }
      </nav>
    </footer>
  `,
  styles: [`
    footer {
      background:#020617; color:#94a3b8;
      padding:2rem clamp(1.5rem,8vw,12rem);
      display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;
      font-size:.8rem;
    }
    .copy span { color:#818cf8; }
    .links { display:flex; gap:1.5rem; }
    .links a { color:#64748b; text-decoration:none; transition:color .2s; &:hover { color:#818cf8; } }
  `],
})
export class FooterComponent {
  private readonly scroll = inject(ScrollService);
  readonly year = new Date().getFullYear();

  readonly links = [
    { label: 'About',      id: 'about'      },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects',   id: 'projects'   },
    { label: 'Contact',    id: 'contact'    },
  ];

  go(e: Event, id: string): void {
    e.preventDefault();
    this.scroll.scrollToSection(id);
  }
}
