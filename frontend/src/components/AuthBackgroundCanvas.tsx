import { useEffect, useRef } from 'react';

const PARTICLE_COUNT = 80;
const ORB_COUNT = 4;
const CONNECTION_DIST = 120;
const SHOOTING_STAR_CHANCE = 0.003;

function getThemeColors() {
  if (typeof document === 'undefined') return { bg: '#0D0D14', brand: '#6C63FF', brand2: '#A78BFA' };
  const s = getComputedStyle(document.documentElement);
  return {
    bg: s.getPropertyValue('--bg').trim() || '#0D0D14',
    brand: s.getPropertyValue('--brand').trim() || '#6C63FF',
    brand2: s.getPropertyValue('--brand-2').trim() || '#A78BFA',
  };
}

interface Particle { x: number; y: number; vx: number; vy: number; r: number; opacity: number; phase: number; }
interface Orb { x: number; y: number; vx: number; vy: number; r: number; phase: number; }
interface ShootingStar { x: number; y: number; vx: number; vy: number; life: number; maxLife: number; length: number; }

export function AuthBackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    let orbs: Orb[] = [];
    let shootingStars: ShootingStar[] = [];

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles(w, h);
      initOrbs(w, h);
    }

    function initParticles(w: number, h: number) {
      particles = Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: 0.8 + Math.random() * 1.8,
        opacity: 0.04 + Math.random() * 0.12,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function initOrbs(w: number, h: number) {
      orbs = Array.from({ length: ORB_COUNT }, (_, i) => ({
        x: w * (0.15 + 0.25 * i) + (Math.random() - 0.5) * 200,
        y: h * (0.2 + 0.2 * i) + (Math.random() - 0.5) * 200,
        vx: (Math.random() - 0.5) * 0.06,
        vy: (Math.random() - 0.5) * 0.06,
        r: 100 + Math.random() * 200,
        phase: Math.random() * Math.PI * 2,
      }));
    }

    function draw() {
      if (!canvas || !ctx) return;
      const { width: w, height: h } = canvas.getBoundingClientRect();
      const colors = getThemeColors();
      const t = Date.now() * 0.001;

      // Background
      ctx.fillStyle = colors.bg;
      ctx.fillRect(0, 0, w, h);

      // Ambient orbs with rich gradients
      const orbColors = [
        { inner: 'rgba(108, 99, 255, 0.10)', mid: 'rgba(108, 99, 255, 0.04)' },
        { inner: 'rgba(247, 180, 50, 0.12)',  mid: 'rgba(247, 180, 50, 0.03)' },
        { inner: 'rgba(167, 139, 250, 0.09)', mid: 'rgba(167, 139, 250, 0.03)' },
        { inner: 'rgba(34, 211, 160, 0.07)',   mid: 'rgba(34, 211, 160, 0.02)' },
      ];
      orbs.forEach((orb, i) => {
        const ox = orb.x + Math.sin(t * 0.2 + orb.phase) * 50;
        const oy = orb.y + Math.cos(t * 0.18 + orb.phase * 1.4) * 40;
        orb.x += orb.vx; orb.y += orb.vy;
        if (orb.x < -orb.r || orb.x > w + orb.r) orb.vx *= -1;
        if (orb.y < -orb.r || orb.y > h + orb.r) orb.vy *= -1;

        const oc = orbColors[i % orbColors.length];
        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.r);
        grad.addColorStop(0, oc.inner);
        grad.addColorStop(0.5, oc.mid);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, orb.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Particles with twinkling
      particles.forEach((p) => {
        p.x += p.vx + Math.sin(t * 0.8 + p.phase) * 0.12;
        p.y += p.vy + Math.cos(t * 0.6 + p.phase) * 0.12;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        const twinkle = 0.6 + 0.4 * Math.sin(t * 2.5 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167, 139, 250, ${p.opacity * twinkle})`;
        ctx.fill();
      });

      // Constellation lines between nearby particles
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const alpha = (1 - dist / CONNECTION_DIST) * 0.08;
            ctx.strokeStyle = `rgba(108, 99, 255, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Shooting stars
      if (Math.random() < SHOOTING_STAR_CHANCE) {
        const startX = Math.random() * w;
        const angle = Math.PI * 0.2 + Math.random() * 0.3;
        shootingStars.push({
          x: startX, y: -10,
          vx: Math.cos(angle) * (3 + Math.random() * 3),
          vy: Math.sin(angle) * (3 + Math.random() * 3),
          life: 0,
          maxLife: 40 + Math.random() * 40,
          length: 30 + Math.random() * 50,
        });
      }

      shootingStars = shootingStars.filter((s) => {
        s.x += s.vx; s.y += s.vy; s.life++;
        const progress = s.life / s.maxLife;
        const alpha = progress < 0.3 ? progress / 0.3 : 1 - (progress - 0.3) / 0.7;
        const grad = ctx.createLinearGradient(
          s.x, s.y,
          s.x - s.vx * (s.length / Math.sqrt(s.vx * s.vx + s.vy * s.vy)),
          s.y - s.vy * (s.length / Math.sqrt(s.vx * s.vx + s.vy * s.vy)),
        );
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.7})`);
        grad.addColorStop(0.3, `rgba(167, 139, 250, ${alpha * 0.4})`);
        grad.addColorStop(1, 'transparent');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        const len = s.length / Math.sqrt(s.vx * s.vx + s.vy * s.vy);
        ctx.lineTo(s.x - s.vx * len, s.y - s.vy * len);
        ctx.stroke();

        // Bright head
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
        ctx.fill();

        return s.life < s.maxLife;
      });

      // Center vignette glow (subtle)
      const vGrad = ctx.createRadialGradient(w / 2, h * 0.35, 0, w / 2, h * 0.35, Math.max(w, h) * 0.6);
      vGrad.addColorStop(0, 'rgba(108, 99, 255, 0.03)');
      vGrad.addColorStop(0.5, 'transparent');
      vGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = vGrad;
      ctx.fillRect(0, 0, w, h);

      animationId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(animationId); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: 'block' }}
      aria-hidden
    />
  );
}
