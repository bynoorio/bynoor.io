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

/** Wires up the 1-click copy buttons for bios and announcement details on /press/. */
export function initPress(root = document) {
  root.querySelectorAll('[data-copy-bio-card]').forEach((button) => {
    button.addEventListener('click', async () => {
      const card = button.closest('[data-bio-card]');
      const text = Array.from(card?.querySelectorAll('[data-bio-text] p') || [])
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
