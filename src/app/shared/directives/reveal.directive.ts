import { Directive, ElementRef, Input, OnInit, OnDestroy, inject } from '@angular/core';

@Directive({ selector: '[appReveal]' })
export class RevealDirective implements OnInit, OnDestroy {
  @Input() revealDelay = 0;

  readonly #el = inject(ElementRef<HTMLElement>);
  #observer?: IntersectionObserver;

  ngOnInit(): void {
    const el = this.#el.nativeElement;
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.6s ease ${this.revealDelay}ms, transform 0.6s ease ${this.revealDelay}ms`;

    this.#observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
          this.#observer?.unobserve(el);
        }
      });
    }, { threshold: 0.1 });

    this.#observer.observe(el);
  }

  ngOnDestroy(): void {
    this.#observer?.disconnect();
  }
}
