'use client';

// Ambient Three.js canvas for the hero. Subtle drifting particle field
// in the brand palette. Client-only (loaded via next/dynamic with
// ssr:false so the static export never tries to render it server-side).
//
// Backend selection:
//   - WebGPU is detected and surfaced in a small status badge.
//   - Rendering uses Three.js WebGLRenderer, which auto-selects WebGL2
//     and falls back to WebGL1 when WebGL2 is unavailable.
//   - If no WebGL context is available at all, we render a CSS-only
//     ambient layer instead.
//
// Motion is disabled when the user prefers reduced motion; the canvas
// then renders a single static frame.

import { useEffect, useRef, useState } from 'react';
import { detectBackend, prefersReducedMotion, type RenderBackend } from '@/lib/render';

export default function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [backend, setBackend] = useState<RenderBackend>('css');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const cap = detectBackend();
    setBackend(cap.backend);
    const reduced = prefersReducedMotion();

    // CSS-only fallback path.
    if (cap.backend === 'css') {
      return;
    }

    let renderer: import('three').WebGLRenderer | null = null;
    let frame = 0;
    let disposed = false;

    (async () => {
      try {
        const THREE = await import('three');

        const width = mount.clientWidth || window.innerWidth;
        const height = mount.clientHeight || 480;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
        camera.position.set(0, 0, 14);

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'low-power',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setSize(width, height);
        renderer.setClearColor(0x000000, 0);
        mount.appendChild(renderer.domElement);

        // Subtle particle field — small drifting clay-colored points.
        const COUNT = reduced ? 60 : 140;
        const positions = new Float32Array(COUNT * 3);
        const colors = new Float32Array(COUNT * 3);
        const palette = [
          new THREE.Color('#F4EDE0'), // cream
          new THREE.Color('#8B865C'), // olive
          new THREE.Color('#D87355'), // terracotta
          new THREE.Color('#E0D3BC'), // light cream
        ];
        for (let i = 0; i < COUNT; i++) {
          const i3 = i * 3;
          positions[i3] = (Math.random() - 0.5) * 22;
          positions[i3 + 1] = (Math.random() - 0.5) * 12;
          positions[i3 + 2] = (Math.random() - 0.5) * 10;
          const c = palette[Math.floor(Math.random() * palette.length)];
          colors[i3] = c.r;
          colors[i3 + 1] = c.g;
          colors[i3 + 2] = c.b;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const mat = new THREE.PointsMaterial({
          size: 0.16,
          vertexColors: true,
          transparent: true,
          opacity: 0.75,
          depthWrite: false,
          blending: THREE.NormalBlending,
        });
        const points = new THREE.Points(geo, mat);
        scene.add(points);

        // A couple of slow-rotating wireframe clay forms as quiet anchors.
        const formGeo = new THREE.IcosahedronGeometry(2.2, 1);
        const formMat = new THREE.MeshBasicMaterial({
          color: 0x8B865C,
          wireframe: true,
          transparent: true,
          opacity: 0.18,
        });
        const formA = new THREE.Mesh(formGeo, formMat);
        formA.position.set(-6, 1.5, -2);
        scene.add(formA);

        const formB = new THREE.Mesh(
          new THREE.TorusGeometry(1.4, 0.45, 12, 24),
          new THREE.MeshBasicMaterial({
            color: 0xD87355,
            wireframe: true,
            transparent: true,
            opacity: 0.16,
          }),
        );
        formB.position.set(6.5, -1.2, -1);
        scene.add(formB);

        const render = () => {
          if (disposed || !renderer) return;
          if (!reduced) {
            const t = performance.now() * 0.0005;
            points.rotation.y = t * 0.4;
            points.rotation.x = Math.sin(t * 0.3) * 0.05;
            formA.rotation.y = t * 0.6;
            formA.rotation.x = t * 0.3;
            formB.rotation.y = -t * 0.5;
            formB.rotation.z = t * 0.2;
            camera.position.x = Math.sin(t * 0.25) * 0.8;
            camera.lookAt(0, 0, 0);
          }
          renderer.render(scene, camera);
          frame = requestAnimationFrame(render);
        };

        if (reduced) {
          renderer.render(scene, camera); // single static frame
        } else {
          render();
        }

        const onResize = () => {
          if (!renderer || !mount) return;
          const w = mount.clientWidth || window.innerWidth;
          const h = mount.clientHeight || 480;
          renderer.setSize(w, h);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        };
        window.addEventListener('resize', onResize);

        // Visibility pause — free the GPU when the tab is hidden.
        const onVisibility = () => {
          if (document.hidden) {
            cancelAnimationFrame(frame);
          } else if (!reduced && !disposed) {
            render();
          }
        };
        document.addEventListener('visibilitychange', onVisibility);

        // Cleanup closure captures the listeners.
        (mount as HTMLDivElement & { __cleanup?: () => void }).__cleanup = () => {
          window.removeEventListener('resize', onResize);
          document.removeEventListener('visibilitychange', onVisibility);
        };
      } catch {
        setFailed(true);
      }
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      const cleanup = (mount as HTMLDivElement & { __cleanup?: () => void }).__cleanup;
      if (cleanup) cleanup();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === mount) {
          mount.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 -z-10"
      aria-hidden="true"
    >
      {/* CSS ambient fallback — always present underneath, so if WebGL
          fails or is unavailable the hero still has a soft gradient field. */}
      <div className="absolute inset-0 hero-ambient-fallback" />
      {failed && (
        <div className="absolute inset-0 hero-ambient-fallback" />
      )}
      <span className="sr-only">
        Ambient animated background. Backend: {backend}.
      </span>
    </div>
  );
}
