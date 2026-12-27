import { copyToClipboard } from './clipboard.js';

/**
 * Temporarily swaps a copy button's visible label so the user gets immediate
 * inline feedback alongside the clipboard toast.
 */
function flashButtonLabel(button, doneLabel) {
  const label = button.querySelector('[data-copy-label]') || button;
  const original = label.dataset.originalLabel || label.textContent;
  label.dataset.originalLabel = original;
  label.textContent = doneLabel;

  if (button._resetTimer) {
    clearTimeout(button._resetTimer);
  }

  button._resetTimer = setTimeout(() => {
    label.textContent = original;
    button._resetTimer = null;
  }, 2000);
}

/**
 * Wires up the language button on each bio card and the 1-click copy buttons
 * for bios and announcement details on /press/.
 *
 * Without JavaScript every card shows both languages; once initialized, each
 * card opens in English and switches on its own.
 */
export function initPress(root = document) {
  const main = root.querySelector('.press') || root;
  main.classList?.add('press--ready');

  root.querySelectorAll('[data-bio-card]').forEach((card) => {
    const versions = Array.from(card.querySelectorAll('[data-bio-version]'));
    const show = (key) => {
      versions.forEach((version) => {
        version.hidden = version.dataset.bioVersion !== key;
      });
    };

    show('en');

    card.querySelectorAll('[data-bio-switch]').forEach((button) => {
      button.addEventListener('click', () => {
        show(button.dataset.bioSwitch);
        // The pressed button is now hidden, so keep focus on its counterpart
        card.querySelector('[data-bio-version]:not([hidden]) [data-bio-switch]')?.focus();
      });
    });
  });

  root.querySelectorAll('[data-copy-bio-card]').forEach((button) => {
    button.addEventListener('click', async () => {
      const version = button.closest('[data-bio-version]');
      const text = Array.from(version?.querySelectorAll('[data-bio-text] p') || [])
        .map((p) => p.textContent.trim())
        .filter(Boolean)
        .join('\n\n');
      if (!text) return;

      const copied = await copyToClipboard(text, button.dataset.copyToast || 'Bio copied');
      if (copied !== false) {
        flashButtonLabel(button, button.dataset.copyDone || 'Copied');
      }
    });
  });

  root.querySelectorAll('[data-copy-value]').forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.dataset.copyValue;
      if (!value) return;

      const copied = await copyToClipboard(value, button.dataset.copyToast || 'Copied to clipboard');
      if (copied !== false) {
        flashButtonLabel(button, button.dataset.copyDone || 'Copied');
      }
    });
  });
}
