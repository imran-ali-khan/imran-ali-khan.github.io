// Animations and the theme switch for the home page. The page reads fine without any of this.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
const clamp = (v: number) => Math.max(0, Math.min(1, v));

// Dark is the default. A visitor's own choice is remembered.
$('#theme')?.addEventListener('click', () => {
  const root = document.documentElement;
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    // Private windows can block storage; the switch still works for this visit.
  }
});

// Reveal on scroll, and count numbers up the first time they show.
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
      const n = e.target.querySelector<HTMLElement>('[data-count]');
      if (!n || still) return;
      const text = n.dataset.count || '';
      const end = parseFloat(text);
      const digits = text.includes('.') ? 1 : 0;
      const suffix = text.endsWith('+') ? '+' : '';
      const start = performance.now();
      const tick = (t: number) => {
        const p = clamp((t - start) / 1200);
        n.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(digits) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }),
  { rootMargin: '0px 0px -8% 0px' }
);
$$('.rv').forEach((el) => io.observe(el));

// Things that follow the scroll position: progress bar, timeline, stacked cards.
const piles = $$('.pile');
const line = $('.line');
const progress = $('#progress');
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  if (progress) progress.style.transform = `scaleX(${max ? scrollY / max : 0})`;
  if (line) {
    const r = line.getBoundingClientRect();
    line.style.setProperty('--p', String(still ? 1 : clamp((innerHeight * 0.7 - r.top) / r.height)));
  }
  piles.forEach((card, i) => {
    const next = piles[i + 1];
    if (!next || still || innerWidth <= 900) return card.style.removeProperty('transform');
    const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
    card.style.transform = `scale(${1 - clamp(1 - gap / card.offsetHeight) * 0.05})`;
  });
};
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

// The order diagram: a dot travels to the next part, then that part lights up.
const nodes = $$('.node');
const wires = $$('.wire');
const say = $('#say');
const steps = $$('#steps li').map((li) => li.textContent || '');
let step = 0;
let visible = false;
const flow = $('.flow');
if (flow) new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(flow);
if (!still && say && nodes.length) {
  setInterval(() => {
    if (!visible || document.hidden) return;
    const next = (step + 1) % nodes.length;
    if (next) {
      const wire = wires[step];
      wire.classList.remove('go');
      void wire.offsetWidth; // restart the animation
      wire.classList.add('go');
    }
    step = next;
    setTimeout(() => {
      nodes.forEach((n, i) => n.classList.toggle('on', i === next));
      say.innerHTML = '';
      const text = document.createElement('span');
      text.textContent = steps[next];
      say.append(text);
    }, next ? 700 : 0);
  }, 2600);
}

// Rows of app screens: they drift on their own, and stop while the visitor scrolls, drags or points at them.
$$('.strip').forEach((strip) => {
  const el = $('.drift', strip)!;
  const direction = strip.dataset.reverse ? -1 : 1;
  const speed = 28; // pixels a second
  let set = 0; // width of one copy of the row
  let pos = 0;
  let hover = false;
  let held = false;
  let onScreen = false;
  let resumeAt = 0;
  let last = 0;

  const rest = (ms = 2500) => (resumeAt = performance.now() + ms);
  // Jump by exactly one copy near either end, which looks identical, so the row never runs out.
  const wrap = () => {
    if (!set) return 0;
    const jump = el.scrollLeft < set * 0.5 ? set : el.scrollLeft >= set * 1.5 ? -set : 0;
    if (jump) el.scrollLeft += jump;
    return jump;
  };
  const measure = () => {
    set = el.scrollWidth / 3;
    el.scrollLeft = pos = set;
  };
  measure();
  addEventListener('resize', measure);

  new IntersectionObserver(([e]) => (onScreen = e.isIntersecting)).observe(el);
  const tick = (t: number) => {
    const dt = Math.min(t - last, 50) / 1000;
    last = t;
    if (!still && onScreen && !hover && !held && t > resumeAt) {
      if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
      pos += speed * dt * direction;
      el.scrollLeft = pos;
      pos += wrap();
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  el.addEventListener('scroll', () => {
    if (performance.now() < resumeAt) wrap();
  }, { passive: true });
  el.addEventListener('wheel', () => rest(), { passive: true });
  el.addEventListener('keydown', () => rest(4000));
  el.addEventListener('touchstart', () => ((held = true), rest()), { passive: true });
  el.addEventListener('touchend', () => ((held = false), rest()), { passive: true });
  el.addEventListener('touchcancel', () => ((held = false), rest()), { passive: true });
  strip.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && (hover = true));
  strip.addEventListener('pointerleave', () => (hover = false));

  // Dragging with a mouse. Touch screens already scroll the row natively.
  let startX = 0;
  let startLeft = 0;
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    held = true;
    rest();
    startX = e.clientX;
    startLeft = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
    el.classList.add('dragging');
  });
  el.addEventListener('pointermove', (e) => {
    if (!el.classList.contains('dragging')) return;
    el.scrollLeft = startLeft - (e.clientX - startX);
    startLeft += wrap();
    rest();
  });
  const release = () => {
    if (!el.classList.contains('dragging')) return;
    el.classList.remove('dragging');
    held = false;
    rest();
  };
  el.addEventListener('pointerup', release);
  el.addEventListener('pointercancel', release);

  $$('.step', strip).forEach((button) => {
    button.addEventListener('click', () => {
      wrap();
      rest(4000);
      const by = Math.min(el.clientWidth * 0.7, 660) * (button.classList.contains('prev') ? -1 : 1);
      el.scrollBy({ left: by, behavior: still ? 'auto' : 'smooth' });
    });
  });
});

// A screenshot follows the cursor over the list of apps.
const list = $('.index');
if (list && matchMedia('(hover: hover)').matches) {
  const peek = document.createElement('img');
  peek.id = 'peek';
  peek.alt = '';
  peek.referrerPolicy = 'no-referrer';
  document.body.append(peek);
  $$('li', list).forEach((li) => {
    li.addEventListener('pointerenter', () => {
      const pic = li.dataset.pic;
      if (!pic) return peek.classList.remove('on');
      peek.src = pic;
      peek.classList.add('on');
    });
    li.addEventListener('pointermove', (e) => {
      const y = Math.max(80, Math.min(e.clientY - 120, innerHeight - 390));
      peek.style.transform = `translate(${e.clientX + 36}px, ${y}px) rotate(3deg)`;
    });
  });
  list.addEventListener('pointerleave', () => peek.classList.remove('on'));
}
