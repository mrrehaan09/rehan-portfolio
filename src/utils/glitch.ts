const glitchTimers = new WeakMap<HTMLElement, number>();

export type GlitchIntensity = 'soft' | 'strong';

export const triggerGlitch = (
  element: HTMLElement | null,
  intensity: GlitchIntensity = 'strong',
) => {
  if (!element) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const existingTimer = glitchTimers.get(element);
  if (existingTimer) {
    window.clearTimeout(existingTimer);
  }

  element.classList.remove('glitch-active', 'glitch-soft');
  void element.offsetWidth;

  if (intensity === 'soft') {
    element.classList.add('glitch-soft');
  }

  element.classList.add('glitch-active');

  const timer = window.setTimeout(() => {
    element.classList.remove('glitch-active', 'glitch-soft');
  }, intensity === 'strong' ? 430 : 300);

  glitchTimers.set(element, timer);
};
