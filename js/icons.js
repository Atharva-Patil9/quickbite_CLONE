/* QuickBite icon set — replaces emoji with inline SVG.
   Food icons are self-contained little badges (own backdrop + colors).
   UI icons mostly use currentColor so they inherit context color;
   a few status icons (dots/check/star/fire) carry fixed semantic colors. */

const FOOD_BG = `<rect x="2" y="2" width="44" height="44" rx="14" fill="var(--cream-dim)"/>`;

const FOOD_ICONS = {
  '☕': `${FOOD_BG}
    <path d="M14 20h18l-2 14a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3l-2-14z" fill="var(--charcoal)"/>
    <path d="M32 23c4 0 6 2.5 6 5.5S36 34 32 34" fill="none" stroke="var(--charcoal)" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M19 16c-1.5-2 1.5-3 0-5" stroke="var(--red)" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M25 16c-1.5-2 1.5-3 0-5" stroke="var(--red)" stroke-width="2" fill="none" stroke-linecap="round"/>`,

  '🌯': `${FOOD_BG}
    <rect x="11" y="18" width="26" height="14" rx="7" fill="var(--amber)" transform="rotate(-20 24 24)"/>
    <path d="M14 21 L34 29" stroke="var(--cream)" stroke-width="1.4" opacity="0.55" transform="rotate(-20 24 24)"/>
    <circle cx="19" cy="21" r="1.6" fill="var(--red)"/>
    <circle cx="23" cy="24" r="1.6" fill="var(--green)"/>`,

  '🍉': `${FOOD_BG}
    <path d="M13 29 A15 15 0 0 1 35 29 Z" fill="var(--red)"/>
    <path d="M11 29 A17 17 0 0 1 37 29" fill="none" stroke="var(--green)" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="20" cy="25" r="1.1" fill="var(--charcoal)"/>
    <circle cx="24" cy="27" r="1.1" fill="var(--charcoal)"/>
    <circle cx="28" cy="25" r="1.1" fill="var(--charcoal)"/>`,

  '🍔': `${FOOD_BG}
    <path d="M14 32h20a2 2 0 0 1 2 2 2 2 0 0 1-2 2H14a2 2 0 0 1-2-2 2 2 0 0 1 2-2z" fill="var(--amber)"/>
    <rect x="12" y="27" width="24" height="4" rx="2" fill="var(--charcoal)"/>
    <path d="M12 24c2-2 4 2 6 0s4 2 6 0 4 2 6 0 4 2 6 0" stroke="var(--green)" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M14 22c0-6 5-9 10-9s10 3 10 9z" fill="var(--amber)"/>
    <circle cx="20" cy="16" r="0.9" fill="var(--cream)"/><circle cx="24" cy="14.5" r="0.9" fill="var(--cream)"/><circle cx="28" cy="16" r="0.9" fill="var(--cream)"/>`,

  '🍕': `${FOOD_BG}
    <path d="M24 12 L38 34 L10 34 Z" fill="var(--amber)"/>
    <path d="M24 17 L34 32 L14 32 Z" fill="var(--red)"/>
    <circle cx="24" cy="24" r="1.6" fill="var(--red-dark)"/><circle cx="20" cy="28" r="1.6" fill="var(--red-dark)"/><circle cx="28" cy="28" r="1.6" fill="var(--red-dark)"/>
    <circle cx="22" cy="22" r="1" fill="var(--cream)"/><circle cx="27" cy="24" r="1" fill="var(--cream)"/>`,

  '🍚': `${FOOD_BG}
    <path d="M12 26c0 7 5.4 12 12 12s12-5 12-12z" fill="var(--charcoal)"/>
    <ellipse cx="24" cy="26" rx="12" ry="3" fill="var(--red)"/>
    <ellipse cx="24" cy="23" rx="8" ry="5" fill="var(--cream)"/>`,

  '🍛': `${FOOD_BG}
    <path d="M12 26c0 7 5.4 12 12 12s12-5 12-12z" fill="var(--charcoal)"/>
    <ellipse cx="24" cy="26" rx="12" ry="3" fill="var(--amber)"/>
    <circle cx="24" cy="24" r="2" fill="var(--green)"/>`,

  '🍜': `${FOOD_BG}
    <path d="M12 26c0 7 5.4 12 12 12s12-5 12-12z" fill="var(--charcoal)"/>
    <ellipse cx="24" cy="26" rx="12" ry="3" fill="var(--red)"/>
    <path d="M16 23c2-3 4 3 6 0s4 3 6 0 4 3 6 0" stroke="var(--cream)" stroke-width="2" fill="none" stroke-linecap="round"/>
    <line x1="30" y1="14" x2="35" y2="19" stroke="var(--charcoal-soft)" stroke-width="1.3" stroke-linecap="round"/>
    <line x1="33" y1="14" x2="38" y2="19" stroke="var(--charcoal-soft)" stroke-width="1.3" stroke-linecap="round"/>`,

  '🍝': `${FOOD_BG}
    <circle cx="24" cy="26" r="13" fill="var(--cream)" stroke="var(--line)" stroke-width="2"/>
    <path d="M18 26c1-4 4-5 6-3s0 5-2 3 1-6 5-4 3 5 1 6" stroke="var(--amber)" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="19" cy="30" r="2" fill="var(--red)"/><circle cx="27" cy="31" r="2" fill="var(--red)"/>`,

  '🍞': `${FOOD_BG}
    <path d="M12 32c0-9 5-14 12-14s12 5 12 14z" fill="var(--amber)"/>
    <rect x="12" y="31" width="24" height="4" rx="2" fill="var(--amber)"/>
    <path d="M18 21c1 3 1 6 0 9M24 19c1 4 1 7 0 11M30 21c1 3 1 6 0 9" stroke="var(--cream)" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.7"/>`,

  '🍟': `${FOOD_BG}
    <path d="M16 24 L32 24 L30 36 L18 36 Z" fill="var(--red)"/>
    <rect x="16" y="24" width="16" height="3" fill="var(--cream)"/>
    <rect x="18" y="13" width="3" height="13" rx="1.4" fill="var(--amber)"/>
    <rect x="22.5" y="11" width="3" height="15" rx="1.4" fill="var(--amber)"/>
    <rect x="27" y="14" width="3" height="12" rx="1.4" fill="var(--amber)"/>`,

  '🍦': `${FOOD_BG}
    <path d="M20 26 L28 26 L24 38 Z" fill="var(--amber)"/>
    <circle cx="24" cy="19" r="8" fill="var(--cream)"/>
    <circle cx="24" cy="13" r="2" fill="var(--red)"/>`,

  '🍩': `${FOOD_BG}
    <circle cx="24" cy="24" r="11" fill="var(--amber)"/>
    <circle cx="24" cy="24" r="4.5" fill="var(--cream-dim)"/>
    <path d="M14 21c4-3 8 2 12 0s8-3 12 0" stroke="var(--red)" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="17" cy="27" r="1" fill="var(--green)"/><circle cx="31" cy="26" r="1" fill="var(--green)"/>`,

  '🍳': `${FOOD_BG}
    <ellipse cx="24" cy="27" rx="13" ry="8.5" fill="var(--cream)"/>
    <circle cx="24" cy="26" r="6" fill="var(--amber)"/>
    <circle cx="22" cy="24" r="1.4" fill="var(--cream)" opacity="0.8"/>`,

  '🍗': `${FOOD_BG}
    <path d="M28 14c4 0 7 3 7 7 0 5-4 8-8 10l-6 6a2.6 2.6 0 0 1-3.7-3.7l6-6c-3-4-3-9 0-12.3 1.3-1.5 3-1 4.7-1z" fill="var(--amber)"/>
    <circle cx="17" cy="35" r="2.6" fill="var(--cream)"/>`,

  '🥗': `${FOOD_BG}
    <path d="M12 24c0 7 5.4 12 12 12s12-5 12-12z" fill="var(--green)"/>
    <ellipse cx="24" cy="24" rx="12" ry="3" fill="var(--cream)"/>
    <circle cx="19" cy="21" r="1.7" fill="var(--red)"/><circle cx="24" cy="19" r="1.7" fill="var(--amber)"/><circle cx="29" cy="21" r="1.7" fill="var(--charcoal)"/>`,

  '🥛': `${FOOD_BG}
    <path d="M18 14h12l-1.5 22a2 2 0 0 1-2 1.8h-5a2 2 0 0 1-2-1.8z" fill="var(--cream)" stroke="var(--line)" stroke-width="1.4"/>
    <rect x="18" y="14" width="12" height="3" fill="var(--red)"/>`,

  '🥟': `${FOOD_BG}
    <path d="M14 27c0-6.5 4.5-9.5 10-9.5s10 3 10 9.5c0 5-4.5 8-10 8s-10-3-10-8z" fill="var(--cream)"/>
    <path d="M16 20.5c2-2 4-2 6 0M22 18.5c2-2 4-2 6 0M28 20.5c2-2 4-2 6 0" stroke="var(--line)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="24" cy="36" rx="9" ry="1.4" fill="var(--charcoal)" opacity="0.12"/>`,

  '🥤': `${FOOD_BG}
    <path d="M16 18h16l-2 18a2 2 0 0 1-2 1.8h-8a2 2 0 0 1-2-1.8z" fill="var(--red)"/>
    <rect x="15" y="15" width="18" height="4" rx="1.6" fill="var(--cream)"/>
    <rect x="22.5" y="9" width="3" height="9" rx="1" fill="var(--charcoal-soft)" transform="rotate(12 24 13)"/>`,

  '🥪': `${FOOD_BG}
    <path d="M14 32 L34 32 L24 14 Z" fill="var(--amber)"/>
    <path d="M17.4 28.5 L30.6 28.5 L24 16.5 Z" fill="var(--cream)"/>
    <rect x="16.4" y="26.2" width="15.2" height="2.4" fill="var(--green)"/>
    <rect x="17.2" y="29.4" width="13.6" height="2.4" fill="var(--red)"/>`,

  '🧁': `${FOOD_BG}
    <path d="M17 26 L31 26 L29 36 L19 36 Z" fill="var(--red)"/>
    <path d="M18 28.4 L30 28.4M17.4 32.2 L30.6 32.2" stroke="var(--cream)" stroke-width="1.1"/>
    <path d="M18 26c-1-6 4-11 6-11s7 5 6 11z" fill="var(--amber)"/>
    <circle cx="24" cy="13" r="2" fill="var(--red)"/>`,

  '🧋': `${FOOD_BG}
    <path d="M16 16h16l-2 20a2 2 0 0 1-2 1.8H20a2 2 0 0 1-2-1.8z" fill="var(--cream)" stroke="var(--line)" stroke-width="1.2"/>
    <path d="M17.3 26h13.4l-1.2 10a2 2 0 0 1-2 1.8h-7a2 2 0 0 1-2-1.8z" fill="var(--amber)"/>
    <circle cx="21" cy="33" r="1.2" fill="var(--charcoal)"/><circle cx="24" cy="34.5" r="1.2" fill="var(--charcoal)"/><circle cx="27" cy="33" r="1.2" fill="var(--charcoal)"/>
    <rect x="22.5" y="8" width="3" height="10" fill="var(--charcoal-soft)"/>
    <rect x="15" y="13" width="18" height="3" rx="1.4" fill="var(--red)"/>`,

  '🍽️': `${FOOD_BG}
    <circle cx="24" cy="24" r="13" fill="none" stroke="var(--charcoal)" stroke-width="2"/>
    <circle cx="24" cy="24" r="7" fill="none" stroke="var(--charcoal)" stroke-width="1.5" opacity="0.5"/>`
};

const UI_ICONS = {
  cart: `<path d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.8h8.2a2 2 0 0 0 2-1.6L21 8H6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1.4" fill="currentColor"/><circle cx="17" cy="20" r="1.4" fill="currentColor"/>`,

  search: `<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`,

  fire: `<path d="M12 2c1 4-3 5-3 8a3 3 0 0 0 6 0c0-1-1-2-1-2 2 1 3 3 3 5a5 5 0 0 1-10 0c0-4 3-6 5-11z" fill="var(--red)"/>`,

  clipboard: `<rect x="5" y="4" width="14" height="17" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="9" y="2.3" width="6" height="3" rx="1" fill="currentColor"/><line x1="8" y1="10" x2="16" y2="10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><line x1="8" y1="14" x2="16" y2="14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><line x1="8" y1="18" x2="13" y2="18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,

  plateLine: `<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>`,

  store: `<path d="M4 9l1-5h14l1 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M4 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5 9v10h14V9" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="10" y="14" width="4" height="5" fill="currentColor"/>`,

  receipt: `<path d="M6 2h12v19l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3-2 1.3z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><line x1="9" y1="7" x2="15" y2="7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><line x1="9" y1="11" x2="15" y2="11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><line x1="9" y1="15" x2="13" y2="15" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`,

  clock: `<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,

  close: `<line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,

  dotRed: `<circle cx="12" cy="12" r="6" fill="var(--red)"/>`,
  dotGreen: `<circle cx="12" cy="12" r="6" fill="var(--green)"/>`,
  dotAmber: `<circle cx="12" cy="12" r="6" fill="var(--amber)"/>`,
  checkGreen: `<circle cx="12" cy="12" r="10" fill="var(--green)" opacity="0.15"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="var(--green)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,

  starFilled: `<path d="M12 3l2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L12 16.9 6.4 20.1l1.4-6.3-4.8-4.3 6.4-.6z" fill="var(--amber)"/>`,
  starOutline: `<path d="M12 3l2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L12 16.9 6.4 20.1l1.4-6.3-4.8-4.3 6.4-.6z" fill="none" stroke="var(--line)" stroke-width="1.4"/>`
};

const Icon = {
  food(emoji, cls) {
    const inner = FOOD_ICONS[emoji] || FOOD_ICONS['🍽️'];
    return `<span class="ico ico-food${cls ? ' ' + cls : ''}"><svg viewBox="0 0 48 48">${inner}</svg></span>`;
  },
  ui(name, viewBox, cls) {
    const inner = UI_ICONS[name] || '';
    return `<span class="ico ico-ui${cls ? ' ' + cls : ''}"><svg viewBox="${viewBox || '0 0 24 24'}">${inner}</svg></span>`;
  },
  status(kind, cls) {
    const map = { busy: 'dotRed', quiet: 'dotGreen', ready: 'dotGreen', preparing: 'dotAmber', collected: 'checkGreen' };
    return this.ui(map[kind] || 'dotGreen', '0 0 24 24', cls);
  },
  star(filled, cls) {
    return this.ui(filled ? 'starFilled' : 'starOutline', '0 0 24 24', cls);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-icon]').forEach(el => {
    const name = el.dataset.icon;
    const html = FOOD_ICONS[name] ? Icon.food(name) : Icon.ui(name);
    const wrapper = document.createElement('span');
    wrapper.innerHTML = html;
    const replacement = wrapper.firstElementChild;
    if (el.className) replacement.className += ' ' + el.className;
    if (el.getAttribute('style')) replacement.setAttribute('style', el.getAttribute('style'));
    el.replaceWith(replacement);
  });
});
