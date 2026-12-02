type View = 'default' | 'recruiter' | 'client';
type HeroCopy = { kicker: string; headline: string[]; intro: string; primary: string; href: string };
type ContactCopy = { headline: string[]; text: string; action: string; subject: string };

const viewToggle = document.querySelector<HTMLButtonElement>('#view-toggle')!;
const viewMenu = document.querySelector<HTMLElement>('#view-menu')!;
const viewButtons = document.querySelectorAll<HTMLButtonElement>('button[data-view]');
const hero = document.querySelector<HTMLElement>('[data-views]');
const views: Record<View, HeroCopy> | undefined = hero ? JSON.parse(hero.dataset.views!) : undefined;
const url = new URL(window.location.href);
const contact = document.querySelector<HTMLElement>('[data-contacts]');
const contacts: Record<View, ContactCopy> | undefined = contact ? JSON.parse(contact.dataset.contacts!) : undefined;

function closeMenu() {
  viewMenu.hidden = true;
  viewToggle.setAttribute('aria-expanded', 'false');
}

function setView(requested: string | null, updateUrl = true) {
  const view: View = requested === 'recruiter' || requested === 'client' ? requested : 'default';
  document.body.dataset.view = view;
  if (views) {
    const data = views[view];
    document.querySelector<HTMLElement>('[data-copy="kicker"]')!.textContent = data.kicker;
    document.querySelector<HTMLElement>('[data-copy="intro"]')!.textContent = data.intro;
    const headline = document.querySelector<HTMLElement>('[data-copy="headline"]')!;
    headline.replaceChildren();
    data.headline.forEach((line, index) => {
      if (index) headline.append(document.createElement('br'));
      headline.append(document.createTextNode(`${line}${index < data.headline.length - 1 ? ' ' : ''}`));
    });
    const primary = document.querySelector<HTMLAnchorElement>('[data-copy-link="primary"]')!;
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = data.href.startsWith('#') ? '↓' : '↗';
    primary.replaceChildren(document.createTextNode(data.primary), arrow);
    primary.href = data.href;
  }

  if (contact && contacts) {
    const data = contacts[view];
    const headline = contact.querySelector<HTMLElement>('[data-contact="headline"]')!;
    headline.replaceChildren(document.createTextNode(`${data.headline[0]} `), document.createElement('br'), document.createTextNode(data.headline[1]));
    contact.querySelector<HTMLElement>('[data-contact="text"]')!.textContent = data.text;
    const action = contact.querySelector<HTMLAnchorElement>('[data-contact="action"]')!;
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';
    action.replaceChildren(document.createTextNode(data.action), arrow);
    action.href = `mailto:${contact.dataset.email}?subject=${encodeURIComponent(data.subject)}`;
  }

  viewButtons.forEach((button) => {
    const active = button.dataset.view === view;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
    if (active) document.querySelector('#status-view')!.textContent = button.dataset.label!.toUpperCase();
  });

  // Keep the selected audience when opening a project or another language.
  document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((link) => {
    const target = new URL(link.href, window.location.href);
    if (target.origin !== location.origin || !target.pathname.endsWith('/')) return;
    if (view === 'default') target.searchParams.delete('view');
    else target.searchParams.set('view', view);
    link.href = `${target.pathname}${target.search}${target.hash}`;
  });

  closeMenu();
  if (updateUrl) {
    const current = new URL(window.location.href);
    if (view === 'default') current.searchParams.delete('view');
    else current.searchParams.set('view', view);
    history.replaceState({}, '', `${current.pathname}${current.search}${current.hash}`);
  }
}

viewButtons.forEach((button) => button.addEventListener('click', () => {
  setView(button.dataset.view || null);
  viewToggle.focus();
}));
setView(url.searchParams.get('view'), false);

viewToggle.addEventListener('click', () => {
  const open = viewMenu.hidden;
  viewMenu.hidden = !open;
  viewToggle.setAttribute('aria-expanded', String(open));
  if (open) viewMenu.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
});
document.addEventListener('click', (event) => {
  if (event.target instanceof Element && !event.target.closest('.status-mode-wrap')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !viewMenu.hidden) {
    closeMenu();
    viewToggle.focus();
  }
});

const sections = [...document.querySelectorAll<HTMLElement>('.observed[data-section]')];
if (sections.length) {
  let scheduled = false;
  function updateSection() {
    scheduled = false;
    const header = document.querySelector<HTMLElement>('.topbar')!.offsetHeight;
    const activationLine = header + Math.min(window.innerHeight * 0.25, 180);
    // Observer callbacks only include changed entries, not all visible sections.
    let current = sections[0];
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= activationLine) current = section;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = sections.at(-1)!;
    const name = current.dataset.section!;
    document.querySelector('#status-path')!.textContent = `~/${name}`;
    document.querySelectorAll<HTMLElement>('[data-nav]').forEach((link) => {
      const active = link.dataset.nav === name;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateSection);
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  new ResizeObserver(scheduleUpdate).observe(document.querySelector('main')!);
  updateSection();
}

function updateClock() {
  document.querySelector('#clock')!.textContent = `${new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Montevideo', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())} UYT`;
}
updateClock();
window.setInterval(updateClock, 30_000);
