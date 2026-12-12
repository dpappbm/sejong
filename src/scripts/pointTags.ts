// The toggle button of the tags of a grammar point (src/components/lessonpoint/PointTags.astro): it shows every tag of
// the point and hides the extra ones again. The listener is bound once; the buttons are swapped with the page.
document.addEventListener('click', event => {
  const button = (event.target as Element).closest<HTMLButtonElement>('.tags-toggle');
  if (!button) return;
  const expanded = button.getAttribute('aria-expanded') !== 'true';
  button.setAttribute('aria-expanded', String(expanded));
  button.closest('.point-tags')!.classList.toggle('expanded', expanded);
});
