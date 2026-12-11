// WebGPU / WebGL capability detection.
//
// We try WebGPU first (where supported), then fall back to WebGL2 / WebGL1,
// then to a CSS-only ambient animation. The Three.js scene is loaded
// dynamically (ssr:false) so the static export never tries to server-side
// render it.

export type RenderBackend = 'webgpu' | 'webgl2' | 'webgl1' | 'css';

export interface Capability {
  backend: RenderBackend;
  webgpu: boolean;
  webgl2: boolean;
  webgl1: boolean;
}

let cached: Capability | null = null;

export function detectBackend(): Capability {
  if (cached) return cached;

  if (typeof navigator === 'undefined' || typeof window === 'undefined') {
    cached = { backend: 'css', webgpu: false, webgl2: false, webgl1: false };
    return cached;
  }

  const webgpu = typeof (navigator as Navigator & { gpu?: unknown }).gpu !== 'undefined';
  const canvas = document.createElement('canvas');
  const gl2 = canvas.getContext('webgl2');
  const gl1 = gl2 ?? canvas.getContext('webgl') ?? canvas.getContext('experimental-webgl');

  let backend: RenderBackend = 'css';
  if (webgpu) backend = 'webgpu';
  else if (gl2) backend = 'webgl2';
  else if (gl1) backend = 'webgl1';

  cached = { backend, webgpu, webgl2: !!gl2, webgl1: !!gl1 && !gl2 };
  return cached;
}

// Respect the OS/browser reduced-motion setting.
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
