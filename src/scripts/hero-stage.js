import { onMotionPreferenceChange } from './utils/reduced-motion.js';

/**
 * Hero light. "Noor" means light, so the full stop after the name is a lamp. On
 * the 404 page it is the zero of ٤٠٤, and there is no portrait. Its digits float
 * in front of the wall, and data-shadow says what they cast on it: each ٤ throws
 * a 4. The room gets darker as the lamp is carried off, and notes on the wall
 * (data-hero-notes) can only be read close to it.
 *
 * A WebGL2 fragment shader paints the wall behind the hero. The heading's
 * letters and any portrait are drawn into an occlusion mask at the exact spots
 * the DOM renders them, and every pixel walks a short way towards the lamp to
 * find out whether one of them stands in its light.
 *
 * The lamp follows the mouse, goes where a finger taps, and travels as the page
 * scrolls. Frames are drawn only while it is moving. Under reduced motion the
 * wall is painted once with the lamp at rest; without WebGL2 the CSS glow stays.
 */

const INTRO_MS = 1500;
const HELD_LAMP_PX = 24; // unless the lamp's data-held says otherwise
const INTRO_ARC_PX = 170;
const TURN_MS = 1100; // a shadow turning into its data-shadow

const VERTEX = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

// Letters standing on the wall: their shadows start at their feet
const STANDING = `
const int STEPS = 44;
const float REACH = 0.5; // letter height / lamp height: how far shadows run

float shadow(vec2 p, vec2 toLamp, float n) {
  float shade = 0.0;
  for (int i = 0; i < STEPS; i++) {
    float t = (float(i) + n) / float(STEPS);
    // Sampling blurrier mips further out gives the shadow its penumbra
    float m = textureLod(uMask, (p + toLamp * t * REACH) / uSize, 0.6 + t * 4.2).r;
    shade = max(shade, min(1.0, m * 1.5) * (1.0 - smoothstep(0.3, 1.0, t)));
  }
  return shade;
}`;

// Letters floating off the wall: their shadows are whole, larger, and further
// from the lamp. Red holds the letters, green what they cast.
const FLOATING = `
uniform float uTurn; // 0: the letters' own shadows, 1: what they cast instead

const int TAPS = 20;
const float THROW = 1.72; // lamp to wall / lamp to letter: how much shadows grow

float shadow(vec2 p, vec2 toLamp, float n) {
  // Out of focus halfway through the turn, so neither shape is seen dissolving
  float blur = uSize.x * 0.0012 + 2.0 + 13.0 * sin(3.14159 * uTurn);
  float shade = 0.0;
  for (int i = 0; i < TAPS; i++) {
    float r = sqrt((float(i) + 0.5) / float(TAPS)) * blur;
    float a = float(i) * 2.39996 + n * 6.28318;
    vec2 at = uLamp + (p + r * vec2(cos(a), sin(a)) - uLamp) / THROW;
    vec2 m = textureLod(uMask, at / uSize, 0.8).rg;
    shade += mix(m.r, m.g, uTurn);
  }
  return shade / float(TAPS);
}`;

const fragment = (shadow) => `#version 300 es
precision highp float;
uniform sampler2D uMask;
uniform vec2 uSize;    // hero size, CSS px
uniform float uScale;  // drawing-buffer px per CSS px
uniform vec2 uLamp;    // CSS px, y down
uniform float uPower;
uniform float uSpread; // light falloff radius, CSS px
out vec4 outColor;

float noise(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}
${shadow}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uScale - gl_FragCoord.y) / uScale;
  vec2 toLamp = uLamp - p;
  float n = noise(gl_FragCoord.xy);

  float shade = shadow(p, toLamp, n);

  float x = length(toLamp) / uSpread;
  float light = uPower * pow(1.0 + x * x, -1.35);
  float lit = light * (1.0 - 0.88 * shade);

  // Peak brightness is capped so the hero's smallest text keeps 4.5:1 right beside
  // the lamp. Raising either term means measuring that again.
  vec3 color = vec3(0.034, 0.078, 0.052)
    + vec3(0.130, 0.225, 0.140) * lit
    + vec3(0.285, 0.115, 0.005) * lit * lit;
  outColor = vec4(color + (n - 0.5) / 160.0, 1.0);
}`;

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;

function createPainter(canvas, floating) {
  const gl = canvas.getContext?.('webgl2', { alpha: false, antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment(floating ? FLOATING : STANDING)]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One triangle that covers the viewport
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);

  const u = (name) => gl.getUniformLocation(program, name);
  const uniforms = {
    size: u('uSize'), scale: u('uScale'), lamp: u('uLamp'), power: u('uPower'), spread: u('uSpread'),
    turn: u('uTurn'),
  };

  let spread = 0;

  return {
    resize(width, height, mask, quality) {
      // The light is soft, so it never needs the full device resolution
      const scale = Math.min(0.75, 1000 / width) * quality;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniforms.size, width, height);
      gl.uniform1f(uniforms.scale, scale);
      spread = clamp(Math.hypot(width, height) * 0.27, 230, 560);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask);
      gl.generateMipmap(gl.TEXTURE_2D);
    },
    paint(x, y, power, reach, turn) {
      gl.uniform1f(uniforms.spread, spread * reach);
      gl.uniform2f(uniforms.lamp, x, y);
      gl.uniform1f(uniforms.power, power);
      gl.uniform1f(uniforms.turn, turn);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

export function initHeroStage(root = document) {
  const hero = root.querySelector('#hero');
  const canvas = hero?.querySelector('[data-hero-canvas]');
  const title = hero?.querySelector('.hero__title');
  const stop = hero?.querySelector('[data-hero-stop]');
  const portrait = hero?.querySelector('[data-hero-portrait]');
  const lampEl = hero?.querySelector('[data-hero-lamp]');
  const notesEl = hero?.querySelector('[data-hero-notes]');
  const socketEl = hero?.querySelector('[data-hero-socket]');
  const idle = { destroy() {} };
  if (!canvas || !title || !stop || !lampEl || !socketEl) return idle;

  const held = Number(lampEl.dataset.held) || HELD_LAMP_PX;
  const floating = Boolean(title.querySelector('[data-shadow]'));
  const painter = createPainter(canvas, floating);
  const mask = document.createElement('canvas');
  const pen = painter && mask.getContext('2d');
  if (!pen) return idle;

  const events = new AbortController();
  const listen = (target, type, fn) =>
    target.addEventListener(type, fn, { passive: true, signal: events.signal });

  let reduced = true;
  let size = { width: 0, height: 0 };
  let home = { x: 0, y: 0, d: 0 }; // the full stop's centre and diameter
  const lamp = { x: 0, y: 0, power: 1 };
  let mouse = null; // viewport coordinates while the mouse is over the hero
  let tapped = null; // hero coordinates of the last tap
  let overText = false;
  let turn = floating ? 0 : 1; // how far the shadows are from the letters' own
  let litAt = []; // elements lit through CSS, and where they are
  let introStart = null;
  let lastFrame = 0;
  let quality = 1;
  let slowFrames = 0;
  let raf = null;

  /** Draws what a letter casts, in green, as tall as the letter and centred on it. */
  function drawCast(el, { x, y, height }) {
    pen.save();
    pen.globalCompositeOperation = 'lighter';
    pen.fillStyle = '#0f0';
    const font = (px) => `600 ${px}px ${getComputedStyle(hero).getPropertyValue('--display')}`;
    pen.font = font(100);
    pen.font = font((100 * height) / pen.measureText(el.dataset.shadow).actualBoundingBoxAscent);
    const m = pen.measureText(el.dataset.shadow);
    pen.fillText(
      el.dataset.shadow,
      x - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2,
      y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
    );
    pen.restore();
  }

  /** Reads where the browser put each letter and redraws the occlusion mask. */
  function measure() {
    const box = hero.getBoundingClientRect();
    if (!box.width || !box.height) return;
    size = { width: box.width, height: box.height };
    mask.width = Math.round(box.width);
    mask.height = Math.round(box.height);
    pen.fillStyle = '#000';
    pen.fillRect(0, 0, mask.width, mask.height);
    pen.fillStyle = floating ? '#f00' : '#fff';
    litAt = [floating && title, notesEl].filter(Boolean).map((el) => {
      const at = el.getBoundingClientRect();
      return { el, x: at.left - box.left, y: at.top - box.top };
    });

    const range = document.createRange();
    const texts = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) {
      const node = texts.currentNode;
      const parent = node.parentElement;
      if (parent.closest('.sr-only, .hero__o')) continue;
      const style = getComputedStyle(parent);
      pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;

      [...node.data].forEach((char, i) => {
        if (!char.trim()) return;
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getBoundingClientRect();
        const m = pen.measureText(char);
        const x = rect.left - box.left;
        const baseline = rect.top - box.top + m.fontBoundingBoxAscent;
        if (parent === stop) {
          home = {
            x: x + (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2,
            y: baseline - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
            d: m.actualBoundingBoxRight + m.actualBoundingBoxLeft,
          };
        } else {
          pen.fillText(char, x, baseline);
          if (parent.dataset.shadow) drawCast(parent, {
            x: x + (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2,
            y: baseline - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
            height: m.actualBoundingBoxAscent + m.actualBoundingBoxDescent,
          });
        }
      });
    }

    if (portrait) {
      const face = portrait.getBoundingClientRect();
      pen.beginPath();
      pen.arc(face.left - box.left + face.width / 2, face.top - box.top + face.height / 2, face.width / 2, 0, Math.PI * 2);
      pen.fill();
    }

    painter.resize(size.width, size.height, mask, quality);
    for (const el of [lampEl, socketEl]) {
      el.style.width = el.style.height = `${home.d}px`;
    }
    socketEl.style.transform = `translate(${home.x - home.d / 2}px, ${home.y - home.d / 2}px)`;
  }

  /** Whether the bulb would touch something being read or clicked; it dims if so. */
  function nearText(at) {
    if (at.x === home.x && at.y === home.y) return false;
    const box = hero.getBoundingClientRect();
    const x = at.x + box.left;
    const y = at.y + box.top;
    const r = held * 0.75;
    return [[0, 0], [0, r], [0, -r], [r, 0], [-r, 0]].some(([dx, dy]) =>
      document.elementFromPoint(x + dx, y + dy)?.closest('#hero a, #hero button, #hero p, [data-hero-notes] span'));
  }

  /** Where the lamp wants to be right now, in hero coordinates. */
  function target() {
    const top = hero.getBoundingClientRect().top;
    if (mouse) return { x: mouse.x, y: mouse.y - top };
    const from = tapped || home;
    const scrolled = clamp(-top / size.height, 0, 1);
    return { x: mix(from.x, size.width * 0.2, scrolled), y: mix(from.y, size.height, scrolled) };
  }

  function draw() {
    // Full-stop sized at home, bulb sized in the hand
    const away = clamp(Math.hypot(lamp.x - home.x, lamp.y - home.y) / (home.d * 3), 0, 1);
    // Whole shadows fall further out, so at home the light has to reach them
    const reach = floating ? mix(1.2, 0.85, away) : 1;
    painter.paint(lamp.x, lamp.y, lamp.power, reach, turn * turn * (3 - 2 * turn));
    for (const { el, x, y } of litAt) {
      el.style.setProperty('--lamp-x', `${(lamp.x - x).toFixed(1)}px`);
      el.style.setProperty('--lamp-y', `${(lamp.y - y).toFixed(1)}px`);
    }
    const scale = mix(1, Math.min(1, held / home.d), away);
    lampEl.style.transform =
      `translate(${lamp.x - home.d / 2}px, ${lamp.y - home.d / 2}px) scale(${scale})`;
    lampEl.style.opacity = overText ? '0.25' : '1';
  }

  /** Softens the light on machines that cannot keep up, rather than letting it lag. */
  function easeLoad(elapsed) {
    // Past 600ms the browser is throttling the tab, which says nothing about the GPU
    slowFrames = elapsed > 30 && elapsed < 600 ? slowFrames + 1 : 0;
    if (slowFrames < 6 || quality < 0.4) return;
    quality *= 0.6;
    slowFrames = 0;
    painter.resize(size.width, size.height, mask, quality);
  }

  function tick(now) {
    raf = null;
    const elapsed = now - lastFrame;
    lastFrame = now;
    easeLoad(elapsed);

    if (introStart !== null) {
      // The lamp comes in from the left, along the name, and lands as its full stop
      const t = clamp((now - introStart) / INTRO_MS, 0, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      lamp.x = mix(-0.08 * size.width, home.x, eased);
      lamp.y = home.y - Math.sin(Math.PI * eased) * Math.min(home.d * 3, INTRO_ARC_PX);
      lamp.power = clamp(t * 2.5, 0, 1);
      draw();
      if (t < 1) return wake();
      introStart = null;
      return turn < 1 ? wake() : undefined;
    }
    turn = Math.min(1, turn + Math.min(elapsed, 100) / TURN_MS);

    const to = target();
    const toPower = overText ? 0.6 : 1;
    // Eased by real time, so the lamp arrives just as soon at any frame rate
    const follow = 1 - Math.exp(-elapsed * 0.009);
    lamp.x = mix(lamp.x, to.x, follow);
    lamp.y = mix(lamp.y, to.y, follow);
    lamp.power = mix(lamp.power, toPower, follow);

    const settled =
      Math.hypot(to.x - lamp.x, to.y - lamp.y) < 0.3 && Math.abs(toPower - lamp.power) < 0.005;
    if (settled) Object.assign(lamp, to, { power: toPower });
    draw();
    return settled && turn === 1 ? undefined : wake();
  }

  function wake() {
    if (reduced || raf !== null) return;
    raf = requestAnimationFrame(tick);
  }

  function move() {
    if (reduced) return;
    introStart = null;
    overText = nearText(target());
    if (raf === null) lastFrame = performance.now();
    wake();
  }

  function rest() {
    Object.assign(lamp, { x: home.x, y: home.y, power: 1 });
    draw();
  }

  listen(hero, 'pointermove', (e) => {
    if (reduced || e.pointerType === 'touch') return;
    mouse = { x: e.clientX - hero.getBoundingClientRect().left, y: e.clientY };
    tapped = null;
    move();
  });
  listen(hero, 'pointerleave', (e) => {
    if (reduced || e.pointerType === 'touch') return;
    mouse = null;
    move();
  });
  listen(hero, 'click', (e) => {
    if (reduced || mouse || e.target.closest?.('a, button')) return;
    const box = hero.getBoundingClientRect();
    tapped = { x: e.clientX - box.left, y: e.clientY - box.top };
    move();
  });
  listen(window, 'scroll', () => {
    if (reduced || hero.getBoundingClientRect().bottom < 0) return;
    move();
  });
  listen(canvas, 'webglcontextlost', () => {
    hero.classList.remove('hero--painted', 'hero--lit');
    canvas.hidden = true;
    destroy();
  });

  function relayout() {
    measure();
    if (reduced) {
      rest();
    } else if (introStart === null) {
      Object.assign(lamp, target());
      draw();
    }
  }

  const resizeObserver = new ResizeObserver(relayout);

  // The mask needs the real letterforms, so wait for the web font
  document.fonts.ready.then(() => {
    if (events.signal.aborted) return;
    measure();
    hero.classList.add('hero--painted');
    onMotionPreferenceChange((isReduced) => {
      if (events.signal.aborted) return;
      const first = introStart === null && reduced && !isReduced && window.scrollY < 8;
      reduced = isReduced;
      hero.classList.toggle('hero--lit', !reduced);
      if (reduced) {
        cancelAnimationFrame(raf);
        raf = null;
        introStart = null;
        mouse = tapped = null;
        overText = false;
        turn = 1;
        rest();
      } else {
        rest();
        if (first) {
          introStart = lastFrame = performance.now();
          lamp.power = 0;
          draw();
        }
        wake();
      }
    });
    resizeObserver.observe(hero);
  });

  function destroy() {
    events.abort();
    resizeObserver.disconnect();
    if (raf !== null) cancelAnimationFrame(raf);
    raf = null;
  }

  return { destroy };
}
