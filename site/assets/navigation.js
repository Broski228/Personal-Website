const header = document.querySelector('.site-header');
const mobileMenu = document.querySelector('.mobile-nav');
const sections = [...document.querySelectorAll('main > section[id]')];
const languageLinks = [...document.querySelectorAll('.language-links a')];
const sectionLinks = [...document.querySelectorAll('.section-links a')];

function currentSection() {
  if (window.scrollY <= 1) return sections[0];

  const viewportBottom = window.scrollY + document.documentElement.clientHeight;
  if (viewportBottom >= document.documentElement.scrollHeight - 1) return sections.at(-1);

  const headingInset = sections[1].querySelector('h2').getBoundingClientRect().top
    - sections[1].getBoundingClientRect().top;
  const readingLine = header.getBoundingClientRect().bottom + headingInset + 1;
  for (const section of sections.slice(1).reverse()) {
    if (section.querySelector('h2').getBoundingClientRect().top <= readingLine) return section;
  }
  return sections[0];
}

function updateNavigation() {
  const fragment = `#${currentSection().id}`;
  for (const link of languageLinks) link.hash = fragment;
  for (const link of sectionLinks) {
    if (link.hash === fragment) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

let pendingFrame = 0;
function scheduleNavigationUpdate() {
  if (pendingFrame) return;
  pendingFrame = requestAnimationFrame(() => {
    pendingFrame = 0;
    updateNavigation();
  });
}

window.addEventListener('scroll', scheduleNavigationUpdate, { passive: true });
window.addEventListener('resize', scheduleNavigationUpdate);
window.addEventListener('hashchange', scheduleNavigationUpdate);
window.addEventListener('pageshow', scheduleNavigationUpdate);
for (const link of languageLinks) link.addEventListener('click', updateNavigation);

mobileMenu.addEventListener('click', (event) => {
  if (event.target.closest('.section-links a')) mobileMenu.open = false;
});
mobileMenu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileMenu.open) {
    mobileMenu.open = false;
    mobileMenu.querySelector('summary').focus();
  }
});
scheduleNavigationUpdate();
