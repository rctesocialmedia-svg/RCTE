// src/components/team/TeamHeroParticles.tsx
"use client";
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import { clubData } from '@/data/clubData';

function SplitChars({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {text.split('').map((ch, idx) => (
        <span
          key={`${ch}-${idx}`}
          className="hero-char inline-block will-change-transform"
          aria-hidden="true"
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  );
}

export default function TeamHeroParticles() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);

  // GSAP entrance sequence for characters and supporting copy
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.set(['.hero-eyebrow', '.hero-char', '.hero-sub', '.hero-scroll'], {
          opacity: 1,
          y: 0,
          rotateX: 0,
        });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.hero-eyebrow',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.55 }
      )
        .fromTo(
          '.hero-char',
          { opacity: 0, y: 48, rotateX: -35 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.75,
            stagger: 0.025,
            ease: 'power4.out',
          },
          '-=0.25'
        )
        .fromTo(
          '.hero-sub',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.35'
        )
        .fromTo(
          '.hero-scroll',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45 },
          '-=0.2'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Three.js interactive 3D particle universe
  useEffect(() => {
    const host = canvasHostRef.current;
    const section = sectionRef.current;
    if (!host || !section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      // Graceful fallback when WebGL is unavailable
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      host.clientWidth / Math.max(host.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 16;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(renderer.domElement);

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 420 : 950;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const cyan = new THREE.Color('#00F2FD');
    const blue = new THREE.Color('#38BDF8');
    const teal = new THREE.Color('#008F9D');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 34;
      positions[i3 + 1] = (Math.random() - 0.5) * 22;
      positions[i3 + 2] = (Math.random() - 0.5) * 18;

      const palette = i % 3 === 0 ? cyan : i % 3 === 1 ? blue : teal;
      colors[i3] = palette.r;
      colors[i3 + 1] = palette.g;
      colors[i3 + 2] = palette.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: isMobile ? 0.14 : 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      pointer.targetX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      pointer.targetY = -((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!host || !renderer) return;
      camera.aspect = host.clientWidth / Math.max(host.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || !renderer) return;

      const elapsed = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      points.rotation.y = elapsed * 0.04 + pointer.x * 0.22;
      points.rotation.x = Math.sin(elapsed * 0.15) * 0.05 + pointer.y * 0.14;
      camera.position.x = pointer.x * 0.8;
      camera.position.y = pointer.y * 0.5;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
      if (renderer?.domElement && host.contains(renderer.domElement)) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[82svh] lg:min-h-[88svh] flex flex-col justify-between overflow-hidden border-b border-subtle"
    >
      {/* Interactive 3D Particle Canvas */}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-85 dark:opacity-100"
      />

      {/* Atmospheric Radial Depth Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 45%, rgba(0, 242, 253, 0.10) 0%, rgba(56, 189, 248, 0.04) 45%, transparent 75%)',
        }}
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-8 pt-16 pb-12 lg:pt-24 lg:pb-16 my-auto">
        <div className="max-w-5xl space-y-6">
          <p className="hero-eyebrow text-xs font-semibold uppercase tracking-[0.18em] text-primaryAccent">
            {clubData.clubName} · {clubData.theme.rotaryYear} Leadership
          </p>

          <h1
            className="font-extrabold text-5xl sm:text-7xl lg:text-[88px] text-primaryText leading-[0.98] tracking-[-0.03em]"
            style={{ perspective: '800px' }}
          >
            <span className="block overflow-hidden">
              <SplitChars text="PEOPLE MAKE" />
            </span>
            <span className="block overflow-hidden text-primaryAccent mt-1">
              <SplitChars text="THE MOVEMENT." />
            </span>
          </h1>

          <p className="hero-sub text-secondaryText text-base sm:text-xl leading-relaxed max-w-2xl">
            Meet the Core Team and Board of Directors turning {clubData.theme.name} —{' '}
            <span className="text-primaryText font-medium">{clubData.theme.tagline}</span> — into
            real-world action across {clubData.district}.
          </p>
        </div>
      </div>

      {/* Scroll Cue */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-8 pb-8">
        <a
          href="#president-scene"
          className="hero-scroll inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-secondaryText hover:text-primaryAccent transition-colors"
        >
          <ArrowDown size={14} className="text-primaryAccent" />
          Scroll to meet the leadership
        </a>
      </div>
    </section>
  );
}
