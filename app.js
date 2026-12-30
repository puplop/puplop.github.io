const search = document.querySelector('#search');
const cards = [...document.querySelectorAll('.skill-card')];
const noResults = document.querySelector('#no-results');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  cards.forEach(card => { card.hidden = !card.dataset.search.toLowerCase().includes(query); });
  noResults.hidden = cards.some(card => !card.hidden);
});
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
function addDepth(element, strength) {
  element.addEventListener('pointermove', event => {
    if (motion.matches || event.pointerType !== 'mouse') return;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    element.style.setProperty('--rx', `${(0.5-y)*strength}deg`);
    element.style.setProperty('--ry', `${(x-0.5)*strength}deg`);
    element.style.setProperty('--mx', `${x*100}%`);
    element.style.setProperty('--my', `${y*100}%`);
  });
  element.addEventListener('pointerleave', () => {
    element.style.removeProperty('--rx'); element.style.removeProperty('--ry');
    element.style.removeProperty('--mx'); element.style.removeProperty('--my');
  });
}
cards.forEach(card => addDepth(card, 8));
addDepth(document.querySelector('.hero-art'), 18);
const welcomeCredits = document.querySelector('#welcome-credits');
if (welcomeCredits && typeof welcomeCredits.showModal === 'function') {
  welcomeCredits.showModal();
}
