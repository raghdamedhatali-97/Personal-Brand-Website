// Small page behaviours: footer year and a gentle reveal as sections scroll in.
document.getElementById('year').textContent = new Date().getFullYear();

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const items = document.querySelectorAll(
    '.head, .hero-stats, .bento .card, .fcard, .float-center, .tools-card, .steps li, .qcard, .about, .faq, .cta'
  );
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  items.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
}
