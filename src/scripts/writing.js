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

  initToc();
  initCopyBlocks(announce);
  initFileDiagnostics(announce);
  initDiffReviews(announce);
  initHabitCheckpoints(announce);
}

function initToc() {
  const details = document.querySelector('.toc__details');
  const list = document.querySelector('[data-toc-list]');
  const now = document.querySelector('[data-toc-now]');
  const toTop = document.getElementById('back-to-top');
  const end = document.querySelector('.essay-updated');
  if (!details || !list) return;

  const links = Array.from(list.querySelectorAll('a'));
  const stops = links
    .map((link) => ({ link, heading: document.getElementById(link.hash.slice(1)) }))
    .filter(({ heading }) => heading);
  const wide = window.matchMedia('(min-width: 1000px)');
  let current;
  let ticking = false;

  function moveLight() {
    if (!details.open) return;
    const link = current ?? links[0];
    if (!link) return;
    const y =
      link.getBoundingClientRect().top - list.getBoundingClientRect().top + link.offsetHeight / 2;
    list.style.setProperty('--light-y', `${y.toFixed(1)}px`);
    list.classList.toggle('is-lit', Boolean(current));
    const box = details.parentElement;
    if (!wide.matches) list.scrollTop = link.offsetTop - list.clientHeight / 2;
    else if (box && box.scrollHeight > box.clientHeight) {
      box.scrollTop = link.offsetTop - box.clientHeight / 2;
    }
  }

  function update() {
    ticking = false;
    toTop?.classList.toggle('visible', window.scrollY > window.innerHeight * 1.2);
    const atEnd = end ? end.getBoundingClientRect().bottom <= window.innerHeight + 1 : false;
    const line = window.innerHeight / 3;
    const reading = atEnd
      ? stops.at(-1)
      : stops.findLast(({ heading }) => heading.getBoundingClientRect().top <= line);
    if (reading?.link === current) return;
    current = reading?.link;
    links.forEach((link) =>
      link === current
        ? link.setAttribute('aria-current', 'location')
        : link.removeAttribute('aria-current')
    );
    if (now) now.textContent = current?.textContent ?? '';
    moveLight();
  }

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true }
  );
  window.addEventListener('resize', moveLight);
  details.addEventListener('toggle', moveLight);
  wide.addEventListener('change', () => {
    details.open = wide.matches;
  });

  const fold = () => {
    if (!wide.matches) details.open = false;
  };
  list.addEventListener('click', (event) => event.target.closest('a') && fold());
  document.addEventListener('click', (event) => !details.contains(event.target) && fold());
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || wide.matches || !details.open) return;
    fold();
    details.querySelector('summary')?.focus();
  });

  toTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0 });
    document.querySelector('.writing-back')?.focus({ preventScroll: true });
  });

  document.fonts?.ready.then(moveLight);
  update();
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
