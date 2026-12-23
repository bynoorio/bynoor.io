/** The dot in bynoor.io is a lamp: off, the stars come out; on, they go. */
export function initFooterLight(root = document) {
  const footer = root.querySelector('[data-footer]');
  const lamp = footer?.querySelector('[data-footer-lamp]');
  if (!lamp) return;

  const label = lamp.querySelector('[data-footer-label]');
  lamp.addEventListener('click', () => {
    const dark = footer.classList.toggle('is-dark');
    label.textContent = dark ? 'Turn on the light' : 'Turn off the light';
  });
}
