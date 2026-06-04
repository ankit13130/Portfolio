import { Component, inject, signal, HostListener } from '@angular/core';
import { ThemeService } from '../../core/services/theme.service';
import { ScrollService } from '../../core/services/scroll.service';
import { PortfolioDataService } from '../../core/services/portfolio-data.service';

interface NavLink { label: string; id: string; }

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  readonly theme  = inject(ThemeService);
  readonly scroll = inject(ScrollService);
  readonly data   = inject(PortfolioDataService);

  readonly mobileOpen = signal(false);
  readonly scrolled   = signal(false);

  readonly navLinks: NavLink[] = [
    { label: 'About',        id: 'about'        },
    { label: 'Experience',   id: 'experience'   },
    { label: 'Skills',       id: 'skills'       },
    { label: 'Projects',     id: 'projects'     },
    { label: 'Achievements', id: 'achievements' },
    { label: 'Contact',      id: 'contact'      },
  ];

  @HostListener('window:scroll')
  onScroll(): void { this.scrolled.set(window.scrollY > 20); }

  navigate(e: Event, id: string): void {
    e.preventDefault();
    this.mobileOpen.set(false);
    this.scroll.scrollToSection(id);
  }
}
