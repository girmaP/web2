
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.post-card, .card, .tool-card, .kpi');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => card.style.transform = 'translateY(-2px)');
    card.addEventListener('mouseleave', () => card.style.transform = 'translateY(0)');
    card.style.transition = 'transform .2s ease';
  });

  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav]').forEach(a => {
    if (a.getAttribute('href') === current) a.setAttribute('aria-current', 'page');
  });
});
