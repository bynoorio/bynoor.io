/**
 * Interactive enhancements for /writing/ articles.
 * Every control degrades cleanly when JavaScript is unavailable:
 * answers, notes, and prompts stay visible by default.
 */
export function initWriting() {
  const live = document.querySelector('[data-writing-live]');
  const announce = (message) => {
    if (!live) return;
    live.textContent = '';
    requestAnimationFrame(() => {
      live.textContent = message;
    });
  };

  initStage();
  initStrip();
  initCopyBlocks(announce);
  initFileDiagnostics(announce);
  initDiffReviews(announce);
  initHabitCheckpoints(announce);
  initSlot(announce);
  initDoor(announce);
  initGradeRun();
  initRefund(announce);
  initNameIt();
  initCity();
  initCall(announce);
  initFleet(announce);
  initWeek();
}

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Three pulls, three prompts, and no fourth one: the lever leaves with the lesson */
function initSlot(announce) {
  document.querySelectorAll('[data-slot]').forEach((root) => {
    const lever = root.querySelector('[data-lever]');
    const pulls = Array.from(root.querySelectorAll('[data-pull]'));
    const reels = Array.from(root.querySelectorAll('[data-reel] i'));
    const end = root.querySelector('[data-slot-end]');
    if (!lever || pulls.length === 0 || !end) return;
    let next = 0;
    const label = () => {
      lever.textContent = `Pull: ${pulls[next].querySelector('b').textContent}`;
    };

    pulls.forEach((pull) => (pull.hidden = true));
    end.hidden = true;
    lever.hidden = false;
    label();

    lever.addEventListener('click', () => {
      if (root.classList.contains('is-spinning')) return;
      const pull = pulls[next];
      const symbols = pull.dataset.reels.split('|');
      root.classList.add('is-spinning');
      window.setTimeout(() => {
        root.classList.remove('is-spinning');
        reels.forEach((reel, i) => (reel.textContent = symbols[i]));
        pull.hidden = false;
        next += 1;
        if (next < pulls.length) {
          announce(pull.textContent);
          label();
          return;
        }
        end.hidden = false;
        end.tabIndex = -1;
        if (document.activeElement === lever) end.focus({ preventScroll: true });
        lever.hidden = true;
        root.classList.add('is-over');
        announce(`${pull.textContent} ${end.textContent}`);
      }, calm() ? 0 : 750);
    });
  });
}

function initDoor(announce) {
  document.querySelectorAll('[data-door]').forEach((root) => {
    const button = root.querySelector('[data-door-open]');
    const after = root.querySelector('[data-door-after]');
    if (!button || !after) return;
    root.classList.remove('is-open');
    after.hidden = true;
    button.hidden = false;
    button.addEventListener('click', () => {
      root.classList.add('is-open');
      after.hidden = false;
      after.tabIndex = -1;
      after.focus({ preventScroll: true });
      button.hidden = true;
      announce('The door is open. Omar is in!');
    });
  });
}

/** grades.js, with the reader's grade. `=` gives everybody 50 */
function initGradeRun() {
  document.querySelectorAll('[data-grade-run]').forEach((root) => {
    const box = root.closest('[data-diff-review]');
    const input = root.querySelector('[data-grade]');
    const value = root.querySelector('[data-grade-value]');
    const out = root.querySelector('[data-grade-out]');
    const op = box?.querySelector('[data-grade-op]');
    const fix = box?.querySelector('[data-grade-fix]');
    if (!input || !op || !fix) return;
    let fixed = false;

    const run = () => {
      const grade = Number(input.value);
      value.textContent = String(grade);
      const text = !fixed ? 'Passed: 50' : grade >= 50 ? `Passed: ${grade}` : 'See you next year.';
      if (out.textContent !== text) out.textContent = text;
    };
    root.hidden = false;
    fix.hidden = false;
    input.addEventListener('input', run);
    fix.addEventListener('click', () => {
      fixed = !fixed;
      fix.setAttribute('aria-pressed', String(fixed));
      op.textContent = fixed ? '>=' : '=';
      op.classList.toggle('is-fixed', fixed);
      run();
    });
    run();
  });
}

/** PR #12, running: the order says PAID until the first refund is saved */
function initRefund(announce) {
  document.querySelectorAll('[data-refund]').forEach((root) => {
    const get = (name) => root.querySelector(`[data-refund-${name}]`);
    const [click, total, log, verdict, fix, reset] = ['click', 'total', 'log', 'verdict', 'fix', 'reset'].map(get);
    const SAVE_MS = 1200;
    let fixed = false;
    let clicks = 0;
    let paid = 0;
    let saved = false;
    let timer;

    const line = (text, bad = false) => {
      const item = document.createElement('li');
      item.textContent = text;
      item.classList.toggle('is-bad', bad);
      log.append(item);
      while (log.children.length > 4) log.firstElementChild.remove();
    };
    const say = (text) => {
      verdict.textContent = text;
      announce(text);
    };
    const start = () => {
      window.clearTimeout(timer);
      clicks = 0;
      paid = 0;
      saved = false;
      log.replaceChildren();
      total.textContent = '0 JOD';
      verdict.textContent = '';
      root.classList.remove('is-robbed');
    };

    click.addEventListener('click', () => {
      clicks += 1;
      if (saved) {
        line(`Click ${clicks}: already REFUNDED. Stop.`);
        say(paid > 100 ? verdict.textContent : fixed ? '100 JOD, once. The second click got nothing.' : 'Too slow, the first one was saved. Try a new order.');
        return;
      }
      paid += 100;
      total.textContent = `${paid} JOD`;
      line(`Click ${clicks}: order is PAID. Refund 100 JOD.`, clicks > 1);
      if (fixed) {
        saved = true;
        return;
      }
      if (clicks === 1) {
        timer = window.setTimeout(() => {
          saved = true;
          line('Saved: order is REFUNDED.');
        }, SAVE_MS);
        return;
      }
      root.classList.add('is-robbed');
      say(`You paid 100 and got ${paid} back. Thank you for shopping with us.`);
    });
    fix.addEventListener('click', () => {
      fixed = !fixed;
      fix.setAttribute('aria-pressed', String(fixed));
      start();
    });
    reset.addEventListener('click', start);
    root.hidden = false;
  });
}

/** Each slide plays when the reader gets to it. Without this, they just stand there */
function initStage() {
  const main = document.querySelector('.writing');
  if (!main || calm() || !('IntersectionObserver' in window)) return;
  const watch = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add('is-in');
        watch.unobserve(target);
      }),
    { rootMargin: '0px 0px -18% 0px' }
  );
  main.classList.add('is-staged');
  main.querySelectorAll('[data-stage]').forEach((el) => watch.observe(el));
}

/** The bar with the contents: how far the reader is, told as a small story */
function initStrip() {
  const strip = document.querySelector('[data-strip]');
  const details = document.querySelector('.toc__details');
  const list = document.querySelector('[data-toc-list]');
  const now = document.querySelector('[data-toc-now]');
  const clock = document.querySelector('[data-clock]');
  const prose = document.querySelector('.essay-prose');
  const toTop = document.getElementById('back-to-top');
  if (!strip || !details || !list || !prose) return;

  const stops = Array.from(list.querySelectorAll('a'))
    .map((link) => ({ link, heading: document.getElementById(link.hash.slice(1)) }))
    .filter(({ heading }) => heading);
  let current;
  let ticking = false;

  function update() {
    ticking = false;
    const box = prose.getBoundingClientRect();
    const far = Math.min(1, Math.max(0, (innerHeight - box.top) / box.height));
    strip.style.setProperty('--p', far.toFixed(4));
    if (clock) {
      // From the page at 3:07 to the start of the working day
      const minutes = Math.round(187 + far * (540 - 187));
      clock.textContent = `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
    }
    toTop?.classList.toggle('visible', scrollY > innerHeight * 1.2);
    const line = innerHeight / 2;
    const reading = stops.findLast(({ heading }) => heading.getBoundingClientRect().top <= line)?.link;
    if (reading === current) return;
    current?.removeAttribute('aria-current');
    current = reading;
    current?.setAttribute('aria-current', 'location');
    if (now) now.textContent = current?.textContent ?? '';
  }

  const later = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };
  addEventListener('scroll', later, { passive: true });
  addEventListener('resize', later);

  const fold = () => (details.open = false);
  list.addEventListener('click', (event) => event.target.closest('a') && fold());
  document.addEventListener('click', (event) => !details.contains(event.target) && fold());
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !details.open) return;
    fold();
    details.querySelector('summary')?.focus();
  });
  toTop?.addEventListener('click', () => {
    scrollTo({ top: 0 });
    document.querySelector('.writing-back')?.focus({ preventScroll: true });
  });
  update();
}

const setAll = (selector, text) =>
  document.querySelectorAll(selector).forEach((el) => (el.textContent = text));

/** The reader's project takes Lina's place on every card, down to the last link */
function initNameIt() {
  const form = document.querySelector('[data-nameit-form]');
  if (!form) return;
  const project = form.querySelector('[data-nameit-project]');
  const need = form.querySelector('[data-nameit-need]');
  const write = () => {
    const name = project.value.trim();
    setAll('[data-my-project]', name || 'Campus Eats');
    setAll('[data-my-need]', need.value);
    setAll('[data-my-by]', name ? 'You' : 'Lina, frontend');
    const slug = name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
    setAll('[data-my-url]', slug ? `you.github.io/${slug}` : '');
  };
  form.hidden = false;
  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('input', write);
  write();
}

/** Shout a number, and stand on that building */
function initCity() {
  document.querySelectorAll('[data-city]').forEach((root) => {
    const input = root.querySelector('[data-city-input]');
    const num = root.querySelector('[data-city-num]');
    const towers = Array.from(root.querySelectorAll('[data-from]'));
    const stand = () => {
      const value = Number(input.value);
      num.textContent = value.toLocaleString('en-US');
      const here = towers.findLast((tower) => Number(tower.dataset.from) <= value) ?? towers[0];
      towers.forEach((tower) => tower.classList.toggle('is-here', tower === here));
    };
    root.querySelector('[data-city-ask]').hidden = false;
    root.classList.add('is-live');
    input.addEventListener('input', stand);
    stand();
  });
}

/** 3:07 AM. It keeps ringing until the reader takes the call */
function initCall(announce) {
  document.querySelectorAll('[data-call]').forEach((root) => {
    const get = (name) => root.querySelector(`[data-call-${name}]`);
    const [note, buttons, answer, pass, bot] = ['note', 'buttons', 'answer', 'pass', 'bot'].map(get);
    buttons.hidden = false;
    pass.addEventListener('click', () => {
      bot.textContent = 'Not me. Bye!';
      root.classList.add('is-gone');
      pass.hidden = true;
      answer.focus({ preventScroll: true });
      announce('The robot: Not me. Bye! It is still ringing.');
    });
    answer.addEventListener('click', () => {
      root.classList.add('is-answered');
      note.textContent = 'PR #12. Eight lines. Refunds. You approved it right after lunch.';
      note.tabIndex = -1;
      note.focus({ preventScroll: true });
      buttons.hidden = true;
      announce(note.textContent);
    });
  });
}

/** The Wizard goes over the fleet, and leaves one app to a human */
function initFleet(announce) {
  document.querySelectorAll('[data-fleet]').forEach((root) => {
    const line = root.querySelector('[data-fleet-line]');
    const sub = root.querySelector('[data-fleet-sub]');
    const run = root.querySelector('[data-fleet-run]');
    const apps = Array.from(root.querySelectorAll('li'));
    const old = [line.innerHTML, sub.textContent];
    const versions = ['v1', 'v2', 'v3'];
    const reset = () =>
      apps.forEach((app, n) => {
        app.classList.remove('is-new', 'is-human');
        app.lastElementChild.textContent = versions[n % 3];
      });
    root.hidden = false;
    reset();
    run.addEventListener('click', () => {
      if (run.getAttribute('aria-disabled') === 'true') return;
      run.setAttribute('aria-disabled', 'true');
      reset();
      [line.innerHTML, sub.textContent] = old;
      const step = calm() ? 0 : 130;
      apps.forEach((app, n) =>
        setTimeout(() => {
          const human = 'human' in app.dataset;
          app.classList.add(human ? 'is-human' : 'is-new');
          app.lastElementChild.textContent = human ? 'Needs a human' : 'vNext';
        }, step * (n + 1))
      );
      setTimeout(() => {
        line.innerHTML = 'One app <em>needs a human.</em>';
        sub.textContent = 'The Wizard knows what it shouldn’t touch, and it says so. That one is yours.';
        run.textContent = 'Run it again';
        run.removeAttribute('aria-disabled');
        announce(`${line.textContent} ${sub.textContent}`);
      }, step * (apps.length + 2));
    });
  });
}

/** The same week, before and after the machine */
function initWeek() {
  document.querySelectorAll('[data-week]').forEach((root) => {
    const build = root.querySelector('[data-week-build]');
    root.classList.add('is-live');
    build.hidden = false;
    build.addEventListener('click', () => {
      const built = root.classList.toggle('is-built');
      build.setAttribute('aria-pressed', String(built));
    });
  });
}

function initCopyBlocks(announce) {
  document.querySelectorAll('[data-copy-block]').forEach((button) => {
    const box = button.closest('.live-box');
    const body = box?.querySelector('.live-box__body');
    if (!body) return;
    const original = button.textContent.trim();

    button.addEventListener('click', async () => {
      const explicit = button.getAttribute('data-copy-text');
      const raw = explicit ?? body.textContent;
      const clean = raw
        .split('\n')
        .map((line) => line.replace(/^\$\s+/, ''))
        .join('\n')
        .trim();

      try {
        await navigator.clipboard.writeText(clean);
        button.textContent = 'Copied';
        announce('Copied to clipboard.');
        window.setTimeout(() => {
          button.textContent = original;
        }, 1800);
      } catch {
        announce('Copy failed. Select the text and copy it manually.');
      }
    });
  });
}

function initFileDiagnostics(announce) {
  document.querySelectorAll('[data-file-diag]').forEach((root) => {
    const buttons = Array.from(root.querySelectorAll('[data-target-file]'));
    const cards = Array.from(root.querySelectorAll('[data-file-card]'));
    const select = (target, notify = false) => {
      buttons.forEach((btn) =>
        btn.setAttribute('aria-pressed', String(btn.dataset.targetFile === target))
      );
      let activeCard;
      cards.forEach((card) => {
        const match = card.dataset.fileCard === target;
        card.dataset.active = String(match);
        if (match) activeCard = card;
      });
      if (notify && activeCard) {
        const name = activeCard.querySelector('.files-diag__name')?.textContent ?? target;
        const job = activeCard.querySelector('.files-diag__job')?.textContent ?? '';
        announce(`Look in ${name}: ${job}`);
      }
    };

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => select(btn.dataset.targetFile, true));
    });
  });
}

function initDiffReviews(announce) {
  document.querySelectorAll('[data-diff-review]').forEach((root) => {
    const buttons = Array.from(root.querySelectorAll('[data-diff-toggle]'));
    const notes = Array.from(root.querySelectorAll('[data-diff-note]'));
    const lines = Array.from(root.querySelectorAll('[data-trap]'));
    const notesWrap = root.querySelector('.code-review__notes');
    if (buttons.length === 0 || notes.length === 0) return;

    // Hide answers until clicked when JS is available
    notes.forEach((note) => {
      note.hidden = true;
    });
    const syncWrap = () => {
      if (notesWrap) notesWrap.hidden = notes.every((note) => note.hidden);
    };
    syncWrap();

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.diffToggle;
        const isOn = btn.getAttribute('aria-pressed') === 'true';
        const next = !isOn;
        btn.setAttribute('aria-pressed', String(next));

        notes
          .filter((note) => note.dataset.diffNote === key)
          .forEach((note) => {
            note.hidden = !next;
            if (next) announce(note.textContent.trim());
          });

        const activeKeys = new Set(
          buttons
            .filter((item) => item.getAttribute('aria-pressed') === 'true')
            .map((item) => item.dataset.diffToggle)
        );
        lines.forEach((line) => {
          const traps = (line.dataset.trap ?? '').split(/\s+/).filter(Boolean);
          line.dataset.active = String(traps.some((trap) => activeKeys.has(trap)));
        });
        syncWrap();
      });
    });
  });
}

function initHabitCheckpoints(announce) {
  const cards = Array.from(document.querySelectorAll('[data-writing-vote] .habit-card'));
  if (cards.length === 0) return;
  const scoreEl = document.querySelector('[data-writing-score]');
  const total = cards.length;
  let answered = 0;
  let correct = 0;

  cards.forEach((card) => {
    const pick = card.querySelector('[data-pick]');
    const why = card.querySelector('[data-why]');
    if (!pick || !why) return;

    // Progressive enhancement: reveal buttons and hide answer until picked
    why.hidden = true;
    pick.hidden = false;

    const buttons = Array.from(pick.querySelectorAll('button'));
    let locked = false;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked) return;
        locked = true;
        const isRightHabit = card.dataset.right === 'true';
        const pickedRight = btn.dataset.says === 'true';
        const matched = pickedRight === isRightHabit;

        btn.setAttribute('aria-pressed', 'true');
        buttons.forEach((other) => {
          if (other !== btn) other.disabled = true;
        });
        why.hidden = false;

        answered += 1;
        if (matched) correct += 1;
        announce(why.textContent.trim());

        if (scoreEl) {
          scoreEl.hidden = false;
          const template = scoreEl.dataset.writingScore || 'You got {right} of {total}.';
          scoreEl.textContent =
            answered === total
              ? template.replace('{right}', String(correct)).replace('{total}', String(total))
              : `Score so far: ${correct} of ${answered} answered (${total} total).`;
        }
      });
    });
  });
}
