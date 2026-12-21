import { prefersReducedMotion, onMotionPreferenceChange } from './utils/reduced-motion.js';

const RIBBON_COUNT = 16;
const SAMPLE_POINTS = 64;
const INTRO_SWEEP_MS = 1650;
const TAP_FOCUS_MS = 2400;

function isReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return prefersReducedMotion();
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Computes the normalized Y target (0..1) for a ribbon point in the
 * converging light-field formation: dispersed complexity on the left
 * merging smoothly into one focused beam on the right.
 */
function computeRibbonY(ribbonIdx, u, width, height, timeSec) {
  const norm = (ribbonIdx / (RIBBON_COUNT - 1)) * 2 - 1; // -1..1
  const breathe = Math.sin(timeSec * 0.45 + ribbonIdx * 0.42) * 0.008;
  const convergence = smoothstep(0.05, 0.86, u);
  const focalY = 0.46 + Math.sin(timeSec * 0.35) * 0.012;
  const spreadLeft = height > width ? 0.38 : 0.44;
  const spreadRight = 0.032;
  const halfSpan = spreadLeft * (1 - convergence) + spreadRight * convergence;
  const drift =
    Math.sin(u * Math.PI * 1.8 - timeSec * 0.38 + ribbonIdx * 0.35) * 0.016 * (1 - convergence * 0.65);
  return focalY + norm * halfSpan + drift + breathe;
}

/**
 * Restored first-version converging lines light field for the pine-green hero.
 * 16 parametric ribbons converge from left to right into a calm focal beam
 * behind the content, reacting softly to desktop pointer movement and taps.
 * Respects prefers-reduced-motion (single static frame, zero rAF loop) and
 * pauses when offscreen or in background tabs.
 */
export function initHeroStage(root = document) {
  const hero = root.getElementById?.('hero') || root.querySelector?.('#hero');
  const canvas = hero?.querySelector?.('[data-hero-canvas]') || null;

  if (!hero || !canvas) {
    return { getRibbonCount: () => RIBBON_COUNT, destroy() {} };
  }

  let ctx = null;
  if (typeof canvas.getContext === 'function') {
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
  }

  const ribbonY = new Float32Array(RIBBON_COUNT * SAMPLE_POINTS);
  let width = 0;
  let height = 0;
  let dpr = 1;
  let initialized = false;
  let startTime = 0;

  // Damped focal light coordinates (normalized 0..1)
  let targetLightX = 0.84;
  let targetLightY = 0.46;
  let lightX = 0.14;
  let lightY = 0.46;
  let pointerInside = false;
  let tapFocusUntil = 0;

  let reduced = isReducedMotion();
  let isVisible = true;
  let rafId = null;
  let observer = null;
  let resizeObserver = null;
  let detachMotion = null;

  const canTrackPointer =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function seedRibbons() {
    for (let r = 0; r < RIBBON_COUNT; r++) {
      for (let i = 0; i < SAMPLE_POINTS; i++) {
        const u = i / (SAMPLE_POINTS - 1);
        ribbonY[r * SAMPLE_POINTS + i] = computeRibbonY(r, u, width || 1200, height || 800, 0);
      }
    }
    initialized = true;
  }

  function resizeCanvas() {
    if (!ctx) return;
    const rect = hero.getBoundingClientRect();
    const nextW = Math.max(1, Math.round(rect.width));
    const nextH = Math.max(1, Math.round(rect.height));
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

    if (nextW === width && nextH === height && nextDpr === dpr && initialized) {
      return;
    }

    width = nextW;
    height = nextH;
    dpr = nextDpr;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!initialized) {
      seedRibbons();
    }

    if (reduced) {
      renderFrame(performance.now(), true);
    }
  }

  function drawRibbonGlint(ribbonIdx, progress, color, radius) {
    const floatIdx = clamp(progress, 0, 1) * (SAMPLE_POINTS - 1);
    const i0 = Math.floor(floatIdx);
    const i1 = Math.min(SAMPLE_POINTS - 1, i0 + 1);
    const frac = floatIdx - i0;
    const base = ribbonIdx * SAMPLE_POINTS;
    const ny = ribbonY[base + i0] * (1 - frac) + ribbonY[base + i1] * frac;
    const gx = progress * width;
    const gy = ny * height;

    const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, radius);
    grad.addColorStop(0, color);
    grad.addColorStop(1, 'rgba(232, 196, 104, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(gx, gy, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function renderFrame(nowMs, isStatic = false) {
    if (!ctx || width <= 0 || height <= 0) return;
    if (!startTime) startTime = nowMs;

    const elapsedMs = nowMs - startTime;
    const timeSec = isStatic ? 0 : elapsedMs / 1000;
    const tapActive = !isStatic && nowMs < tapFocusUntil;

    // Opening calm light sweep from left to right focal point
    if (!isStatic && !pointerInside && !tapActive) {
      if (elapsedMs < INTRO_SWEEP_MS) {
        const p = elapsedMs / INTRO_SWEEP_MS;
        const eased = 1 - Math.pow(1 - p, 3);
        targetLightX = 0.14 + (0.84 - 0.14) * eased;
        targetLightY = 0.46;
      } else {
        targetLightX = 0.84;
        targetLightY = 0.46;
      }
    }

    if (isStatic) {
      lightX = 0.84;
      lightY = 0.46;
    } else {
      lightX += (targetLightX - lightX) * 0.055;
      lightY += (targetLightY - lightY) * 0.055;
    }

    const lerpRate = isStatic ? 1 : 0.065;
    const lxPx = lightX * width;
    const lyPx = lightY * height;
    const deflectRadius = Math.min(width, 960) * 0.24;

    ctx.clearRect(0, 0, width, height);

    // Subtle warm brass optical glow following the damped light source
    const poolRadius = Math.max(width, height) * 0.42;
    const glow = ctx.createRadialGradient(lxPx, lyPx, 0, lxPx, lyPx, poolRadius);
    glow.addColorStop(0, 'rgba(232, 196, 104, 0.085)');
    glow.addColorStop(0.45, 'rgba(147, 208, 169, 0.035)');
    glow.addColorStop(1, 'rgba(12, 27, 19, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // Update and stroke parametric converging ribbons
    for (let r = 0; r < RIBBON_COUNT; r++) {
      const base = r * SAMPLE_POINTS;
      const isHeroRibbon = r === 7 || r === 8 || r === 10;
      const focusFactor = Math.abs((r / (RIBBON_COUNT - 1)) * 2 - 1);

      ctx.beginPath();
      for (let i = 0; i < SAMPLE_POINTS; i++) {
        const u = i / (SAMPLE_POINTS - 1);
        const targetY = computeRibbonY(r, u, width, height, timeSec);
        const currentY = ribbonY[base + i] + (targetY - ribbonY[base + i]) * lerpRate;
        ribbonY[base + i] = currentY;

        const x = u * width;
        let y = currentY * height;

        // Gentle cursor/tap light refraction when active
        if (!isStatic && (pointerInside || tapActive)) {
          const dx = x - lxPx;
          const dy = y - lyPx;
          const dist = Math.hypot(dx, dy);
          if (dist < deflectRadius && dist > 0.001) {
            const pull = Math.pow(1 - dist / deflectRadius, 2);
            y += Math.sign(dy || 1) * pull * 16;
          }
        }

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      // Compute ribbon warmth based on proximity to focal light coordinate
      const sampleMidY = ribbonY[base + Math.round(lightX * (SAMPLE_POINTS - 1))] * height;
      const vertProx = clamp(1 - Math.abs(sampleMidY - lyPx) / (height * 0.42), 0, 1);

      const lineGrad = ctx.createLinearGradient(0, 0, width, 0);
      const lowStop = clamp(lightX - 0.38, 0, 1);
      const midStop = clamp(lightX, 0.05, 0.95);
      const highStop = clamp(lightX + 0.32, 0, 1);

      const baseAlpha = (isHeroRibbon ? 0.2 : 0.115) * (1 - focusFactor * 0.22);
      const brassAlpha = (isHeroRibbon ? 0.44 : 0.24) * (0.35 + vertProx * 0.65);

      lineGrad.addColorStop(0, `rgba(147, 208, 169, ${(baseAlpha * 0.35).toFixed(3)})`);
      lineGrad.addColorStop(lowStop, `rgba(147, 208, 169, ${baseAlpha.toFixed(3)})`);
      lineGrad.addColorStop(midStop, `rgba(232, 196, 104, ${brassAlpha.toFixed(3)})`);
      lineGrad.addColorStop(highStop, `rgba(232, 196, 104, ${(brassAlpha * 0.55).toFixed(3)})`);
      lineGrad.addColorStop(1, `rgba(147, 208, 169, ${(baseAlpha * 0.3).toFixed(3)})`);

      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = isHeroRibbon ? 1.35 : 0.9;
      ctx.stroke();
    }

    // Subtle traveling light glints along focal converging ribbons (crisp & understated)
    if (!isStatic && width >= 640) {
      const g1 = (timeSec * 0.14 + 0.15) % 1;
      const g2 = (timeSec * 0.1 + 0.62) % 1;
      drawRibbonGlint(7, g1, 'rgba(244, 224, 152, 0.34)', 12);
      drawRibbonGlint(8, g2, 'rgba(182, 226, 198, 0.28)', 10);
    }
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function canRunLoop() {
    return (
      Boolean(ctx) &&
      !reduced &&
      isVisible &&
      !(typeof document !== 'undefined' && document.hidden)
    );
  }

  function tick(now) {
    rafId = null;
    if (!canRunLoop()) return;
    renderFrame(now, false);
    rafId = window.requestAnimationFrame(tick);
  }

  function ensureLoop() {
    if (!ctx) return;
    if (reduced) {
      stopLoop();
      renderFrame(performance.now(), true);
      return;
    }
    if (canRunLoop() && rafId === null) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function handlePointerMove(e) {
    if (reduced || !canTrackPointer) return;
    const rect = hero.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerInside = true;
    targetLightX = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    targetLightY = clamp((e.clientY - rect.top) / rect.height, 0, 1);
  }

  function handlePointerLeave() {
    pointerInside = false;
  }

  function handlePointerDown(e) {
    if (reduced || e.target?.closest?.('a, button')) return;
    const rect = hero.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetLightX = clamp(((e.clientX || 0) - rect.left) / rect.width, 0, 1);
    targetLightY = clamp(((e.clientY || 0) - rect.top) / rect.height, 0, 1);
    tapFocusUntil = performance.now() + TAP_FOCUS_MS;
    ensureLoop();
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      stopLoop();
    } else {
      ensureLoop();
    }
  }

  function handleResize() {
    resizeCanvas();
  }

  hero.addEventListener('pointermove', handlePointerMove, { passive: true });
  hero.addEventListener('pointerleave', handlePointerLeave, { passive: true });
  hero.addEventListener('pointerdown', handlePointerDown, { passive: true });

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', handleVisibilityChange);
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('resize', handleResize, { passive: true });
  }

  if (typeof ResizeObserver !== 'undefined' && ctx) {
    resizeObserver = new ResizeObserver(() => resizeCanvas());
    resizeObserver.observe(hero);
  }

  if (typeof IntersectionObserver !== 'undefined' && ctx) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            ensureLoop();
          } else {
            stopLoop();
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(hero);
  }

  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    detachMotion = onMotionPreferenceChange((isNowReduced) => {
      reduced = isNowReduced;
      ensureLoop();
    });
  }

  if (ctx) {
    resizeCanvas();
    ensureLoop();
  }

  return {
    getRibbonCount: () => RIBBON_COUNT,
    destroy() {
      stopLoop();
      hero.removeEventListener('pointermove', handlePointerMove);
      hero.removeEventListener('pointerleave', handlePointerLeave);
      hero.removeEventListener('pointerdown', handlePointerDown);
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibilityChange);
      }
      if (typeof window !== 'undefined') {
        window.removeEventListener('resize', handleResize);
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (typeof detachMotion === 'function') {
        detachMotion();
        detachMotion = null;
      }
    },
  };
}
