import { AfterViewInit, Directive, ElementRef, Input, inject } from '@angular/core';

@Directive({
  selector: '[appSkillAnimate]',
})
export class SkillAnimateDirective implements AfterViewInit {
  @Input({ required: true }) proficiency!: number;

  readonly #el = inject(ElementRef<HTMLElement>);

  ngAfterViewInit(): void {
    const fill = this.#el.nativeElement;

    fill.style.width = `${this.proficiency * 100}%`;
    fill.style.transform = 'scaleX(0)';
    fill.style.transformOrigin = 'left';
    fill.style.transition = 'transform 0.9s cubic-bezier(0.34, 1.56, 0.64, 1)';

    requestAnimationFrame(() => {
      setTimeout(() => {
        fill.style.transform = 'scaleX(1)';
      }, 300);
    });
  }
}
