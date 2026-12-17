import { gsap } from './tokens';

/**
 * Monotonic, GSAP-interpolated numerical percentage controller (0% -> 100%).
 * Ensures displayed progress never jumps backwards mid-load or hits 100% prematurely.
 */
export class ProgressController {
  private readonly selector: string;
  private readonly barSelector: string | null;
  private readonly state = { value: 0 };
  private targetValue = 0;
  private lastRendered = -1;
  private activeTween: gsap.core.Tween | null = null;

  constructor(selector: string, barSelector: string | null = null) {
    this.selector = selector;
    this.barSelector = barSelector;
  }

  get current(): number {
    return this.state.value;
  }

  get target(): number {
    return this.targetValue;
  }

  private render(): void {
    const clamped = Math.min(100, Math.max(0, this.state.value));
    const rounded = Math.round(clamped);

    if (this.barSelector) {
      const barEl = document.querySelector<HTMLElement>(this.barSelector);
      if (barEl) {
        barEl.style.transform = `scaleX(${clamped / 100})`;
      }
    }

    if (rounded === this.lastRendered) return;
    this.lastRendered = rounded;

    const el = document.querySelector<HTMLElement>(this.selector);
    if (el) {
      el.textContent = `${rounded}%`;
    }
  }

  reset(): void {
    this.activeTween?.kill();
    this.activeTween = null;
    this.state.value = 0;
    this.targetValue = 0;
    this.lastRendered = -1;
    this.render();
  }

  setTarget(nextPercent: number, duration = 0.28, ease = 'power2.out'): void {
    const clamped = Math.max(this.targetValue, Math.min(100, nextPercent));
    if (clamped <= this.targetValue && this.activeTween) return;

    this.targetValue = clamped;
    this.activeTween?.kill();
    this.activeTween = gsap.to(this.state, {
      value: clamped,
      duration,
      ease,
      overwrite: 'auto',
      onUpdate: () => this.render(),
      onComplete: () => {
        this.activeTween = null;
        this.render();
      },
    });
  }

  complete(duration = 0.22): Promise<void> {
    this.targetValue = 100;
    this.activeTween?.kill();

    return new Promise((resolve) => {
      if (Math.round(this.state.value) >= 100) {
        this.state.value = 100;
        this.render();
        resolve();
        return;
      }

      this.activeTween = gsap.to(this.state, {
        value: 100,
        duration,
        ease: 'power2.out',
        overwrite: 'auto',
        onUpdate: () => this.render(),
        onComplete: () => {
          this.state.value = 100;
          this.render();
          this.activeTween = null;
          resolve();
        },
      });
    });
  }

  destroy(): void {
    this.activeTween?.kill();
    this.activeTween = null;
  }
}
