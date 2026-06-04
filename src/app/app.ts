import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './layout/navbar/navbar.component';
import { FooterComponent } from './layout/footer/footer.component';
import { ThemeService }    from './core/services/theme.service';
import { ScrollService }   from './core/services/scroll.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <app-navbar />
    <router-outlet />
    <app-footer />
    <button class="back-to-top" [class.visible]="scroll.showBackToTop()"
            (click)="scroll.scrollToTop()" aria-label="Back to top">↑</button>
  `,
  styles: [`
    .back-to-top {
      position:fixed; bottom:2rem; right:2rem; z-index:50;
      width:44px; height:44px; border-radius:50%;
      background:var(--accent); color:#fff; border:none; cursor:pointer;
      font-size:1.1rem; display:flex; align-items:center; justify-content:center;
      box-shadow:0 4px 16px rgba(79,70,229,.35);
      opacity:0; pointer-events:none; transform:translateY(10px);
      transition:opacity .3s, transform .3s, background .2s;
      &.visible { opacity:1; pointer-events:all; transform:translateY(0); }
      &:hover { background:#4338ca; }
    }
  `],
})
export class App {
  readonly scroll = inject(ScrollService);
  readonly #_theme = inject(ThemeService); // eagerly init effect
}
