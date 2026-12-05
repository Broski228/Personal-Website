const header = document.querySelector('.site-header');
const sectionMenu = document.querySelector('.section-menu');
const menuPanel = sectionMenu.querySelector('nav');
const sections = [...document.querySelectorAll('main section[id]')];
const sectionsFromEnd = sections.slice().reverse();
const languageLinks = [...document.querySelectorAll('.language-links a')];
const sectionLinks = [...document.querySelectorAll('.primary-nav a, .section-links a')];

function currentSection() {
  if (window.scrollY <= 1) return sections[0];

  const viewportBottom = window.scrollY + document.documentElement.clientHeight;
  if (viewportBottom >= document.documentElement.scrollHeight - 1) return sections.at(-1);

  const headerBottom = (sectionMenu.open ? menuPanel : header).getBoundingClientRect().bottom;
  const anchorGap = parseFloat(getComputedStyle(sections[0]).scrollMarginTop);
  const readingLine = headerBottom + anchorGap + 1;
  for (const section of sectionsFromEnd) {
    if (section.getBoundingClientRect().top <= readingLine) return section;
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

header.addEventListener('click', (event) => {
  if (event.target.closest('a[href^="#"]')) sectionMenu.open = false;
});
sectionMenu.addEventListener('toggle', scheduleNavigationUpdate);
header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && sectionMenu.open) {
    sectionMenu.open = false;
    sectionMenu.querySelector('summary').focus({ preventScroll: true });
  }
});
scheduleNavigationUpdate();
