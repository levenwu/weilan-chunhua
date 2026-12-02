const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
const mobileLayout = matchMedia('(max-width: 720px)');

menuButton.hidden = false;

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') === 'false');
});

siteNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.querySelector('.site-header').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileLayout.matches && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

mobileLayout.addEventListener('change', () => setMenu(false));

const stageTabs = document.querySelector('.stage-tabs');
const tabs = Array.from(stageTabs.querySelectorAll('[role="tab"]'));
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

function showStage(index) {
  tabs.forEach((tab, position) => {
    const selected = index === position;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[position].hidden = !selected;
  });
}

tabs.forEach((tab, index) => {
  const panel = panels[index];
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  panel.tabIndex = 0;
  tab.addEventListener('click', () => showStage(index));
});

stageTabs.addEventListener('keydown', (event) => {
  const current = tabs.indexOf(event.target);
  if (current < 0) return;

  let next;
  switch (event.key) {
    case 'ArrowLeft':
      next = (current + tabs.length - 1) % tabs.length;
      break;
    case 'ArrowRight':
      next = (current + 1) % tabs.length;
      break;
    case 'Home':
      next = 0;
      break;
    case 'End':
      next = tabs.length - 1;
      break;
    default:
      return;
  }

  event.preventDefault();
  showStage(next);
  tabs[next].focus();
});

showStage(0);
stageTabs.hidden = false;

const copyButton = document.querySelector('#copy-address');
const address = document.querySelector('#visit-address');
const status = document.querySelector('#copy-status');

copyButton.hidden = false;

copyButton.addEventListener('click', async () => {
  status.textContent = '';

  try {
    await navigator.clipboard.writeText(address.textContent.trim());
    status.textContent = '地址已复制';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = '请长按或使用键盘复制地址';
  }
});
