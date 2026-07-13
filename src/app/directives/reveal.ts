import { Directive, ElementRef, OnDestroy, OnInit, inject, input, numberAttribute } from '@angular/core';

/**
 * Scroll-triggered fade-up entrance. Adds the global `.reveal` class,
 * then `.is-visible` once the element enters the viewport (fires once).
 * Optional stagger: [appReveal]="delayMs" for parts that enter together.
 */
@Directive({
  selector: '[appReveal]',
})
export class Reveal implements OnInit, OnDestroy {
  readonly appReveal = input(0, { transform: numberAttribute });

  private readonly el: HTMLElement = inject(ElementRef).nativeElement;
  private observer: IntersectionObserver | undefined;

  ngOnInit(): void {
    this.el.classList.add('reveal');
    const delay = this.appReveal();
    if (delay > 0) {
      this.el.style.transitionDelay = `${delay}ms`;
    }

    if (typeof IntersectionObserver === 'undefined') {
      this.el.classList.add('is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          this.el.classList.add('is-visible');
          this.observer?.disconnect();
        }
      },
      // Fire as soon as any part of the element crosses ~88% down the
      // viewport, so content peeking above the fold after an anchor jump
      // reveals without further scrolling.
      { threshold: 0, rootMargin: '0px 0px -12% 0px' },
    );
    this.observer.observe(this.el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
