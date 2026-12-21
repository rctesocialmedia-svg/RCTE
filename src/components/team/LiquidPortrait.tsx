// src/components/team/LiquidPortrait.tsx
"use client";
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import * as THREE from 'three';

type LiquidPortraitProps = {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
};

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uTexture;
  uniform float uHover;
  uniform float uTime;
  uniform vec2 uImageRes;
  uniform vec2 uPlaneRes;
  varying vec2 vUv;

  vec2 getCoverUv(vec2 uv, vec2 res, vec2 plane) {
    vec2 s = plane;
    vec2 i = res;
    float rs = s.x / max(s.y, 0.001);
    float ri = i.x / max(i.y, 0.001);
    vec2 newUv = uv;
    if (rs > ri) {
      float scale = rs / ri;
      newUv.y = (uv.y - 0.5) / scale + 0.5;
    } else {
      float scale = ri / rs;
      newUv.x = (uv.x - 0.5) / scale + 0.5;
    }
    return newUv;
  }

  void main() {
    vec2 coverUv = getCoverUv(vUv, uImageRes, uPlaneRes);
    float wave = sin(coverUv.y * 12.0 + uTime * 3.0) * 0.012 * uHover;
    float waveY = cos(coverUv.x * 10.0 + uTime * 2.4) * 0.008 * uHover;
    vec2 distorted = coverUv + vec2(wave, waveY);

    float shift = 0.006 * uHover;
    float r = texture2D(uTexture, distorted + vec2(shift, 0.0)).r;
    float g = texture2D(uTexture, distorted).g;
    float b = texture2D(uTexture, distorted - vec2(shift, 0.0)).b;

    gl_FragColor = vec4(r, g, b, 1.0);
  }
`;

export default function LiquidPortrait({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/5]',
  priority = false,
}: LiquidPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hoverTarget = useRef(0);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarsePointer) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0.1, 10);
    camera.position.z = 1;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.pointerEvents = 'none';

    const loader = new THREE.TextureLoader();
    let mesh: THREE.Mesh | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let geometry: THREE.PlaneGeometry | null = null;
    let textureRef: THREE.Texture | null = null;
    let isDisposed = false;
    let isVisible = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    loader.load(
      src,
      (texture) => {
        if (isDisposed || !renderer) {
          texture.dispose();
          return;
        }
        textureRef = texture;
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;

        const img = texture.image as { width?: number; height?: number };
        geometry = new THREE.PlaneGeometry(1, 1);
        material = new THREE.ShaderMaterial({
          vertexShader: VERTEX_SHADER,
          fragmentShader: FRAGMENT_SHADER,
          uniforms: {
            uTexture: { value: texture },
            uHover: { value: 0 },
            uTime: { value: 0 },
            uImageRes: { value: new THREE.Vector2(img.width || 800, img.height || 1000) },
            uPlaneRes: {
              value: new THREE.Vector2(container.clientWidth || 400, container.clientHeight || 500),
            },
          },
        });

        mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);
        container.appendChild(renderer.domElement);
        setWebglReady(true);
      },
      undefined,
      () => {
        setWebglReady(false);
      }
    );

    const onResize = () => {
      if (!renderer || !container || !material) return;
      renderer.setSize(container.clientWidth, container.clientHeight);
      material.uniforms.uPlaneRes.value.set(
        container.clientWidth || 400,
        container.clientHeight || 500
      );
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    const renderLoop = () => {
      rafId = requestAnimationFrame(renderLoop);
      if (!isVisible || !renderer || !material) return;

      material.uniforms.uTime.value = clock.getElapsedTime();
      material.uniforms.uHover.value +=
        (hoverTarget.current - material.uniforms.uHover.value) * 0.08;
      renderer.render(scene, camera);
    };
    renderLoop();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      geometry?.dispose();
      material?.dispose();
      textureRef?.dispose();
      renderer?.dispose();
      if (renderer?.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [src]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        hoverTarget.current = 1;
      }}
      onMouseLeave={() => {
        hoverTarget.current = 0;
      }}
      className={`relative overflow-hidden bg-secondarySurface ${aspectClass} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 45vw"
        className={`object-cover object-top transition-opacity duration-300 ${
          webglReady ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
}
