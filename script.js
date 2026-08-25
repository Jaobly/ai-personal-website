const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.setAttribute('aria-label', isOpen ? '关闭导航菜单' : '打开导航菜单');
});

document.querySelectorAll('.site-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const navigationLinks = [...document.querySelectorAll('.site-nav a')];
const navigationSections = navigationLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean)
  .sort((firstSection, secondSection) => firstSection.offsetTop - secondSection.offsetTop);

const updateActiveNavigation = () => {
  const activationLine = window.scrollY + 150;
  let currentSection = navigationSections[0];

  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    currentSection = navigationSections[navigationSections.length - 1];
  } else {
    navigationSections.forEach((section) => {
      if (section.offsetTop <= activationLine) {
        currentSection = section;
      }
    });
  }

  navigationLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${currentSection.id}`;
    link.classList.toggle('active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
};

let navigationFrame;
window.addEventListener(
  'scroll',
  () => {
    if (navigationFrame) {
      return;
    }

    navigationFrame = window.requestAnimationFrame(() => {
      updateActiveNavigation();
      navigationFrame = undefined;
    });
  },
  { passive: true }
);

window.addEventListener('resize', updateActiveNavigation);
updateActiveNavigation();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
