/* Exotic Motors Midwest — site behaviour (Home first; written against roles, not Home's own sections)
 *
 *  1. Lenis scroll layer — never constructed under reduced motion; anchors on; nested scrollers opt out
 *     with data-lenis-prevent; stopped while the drawer is open. Lenis runs on its own RAF (no GSAP here).
 *  2. Forms (.vform) — validation, two steps where [data-steps], the success state, photo count.
 *  3. Offer drawer (#omodal) — header CTA and make rows open it; make rows prefill the make.
 *  4. Header — stuck state, and the CTA that appears once the hero card has left the screen.
 *  5. Make plate — one car per row on hover/focus, exit before enter.
 *  6. Motion — lines rise out of their own masks (v1 motion language). Content never depends on it.
 */
(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const tok = (n) => getComputedStyle(root).getPropertyValue(n).trim();
  const tms = (n) => parseFloat(tok(n)) || 0;

  /* ---------- 1. Lenis ---------- */
  let lenis = null;
  if (!reduce.matches && window.Lenis) {
    lenis = new window.Lenis({ autoRaf: true, anchors: { offset: -(tms('--hdr-stuck') + 24) }, allowNestedScroll: true, stopInertiaOnNavigate: true });
    window.emLenis = lenis;
  }
  const scrollToEl = (el, block = 'center') => {
    if (lenis) {
      const r = el.getBoundingClientRect();
      const off = block === 'center' ? -(innerHeight - r.height) / 2 : -(tms('--hdr-stuck') + 24);
      lenis.scrollTo(el, { offset: off });
    } else {
      el.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block });
    }
  };

  /* ---------- 2. Forms ---------- */
  const firstInvalid = (scope) => $$('[required]', scope).find((f) => !f.checkValidity());
  const report = (f) => { f.focus({ preventScroll: false }); f.reportValidity(); };

  $$('.vform').forEach((form) => {
    const steps = form.hasAttribute('data-steps');
    const s1 = $('.step1', form), s2 = $$('[data-step2]', form), label = $('[data-step-label]', form);
    const setStep = (n) => {
      if (!steps) return;
      form.dataset.step = n;
      $$('.step1, .step1-acts', form).forEach((e) => { e.hidden = n !== 1; });
      s2.forEach((e) => { e.hidden = n !== 2; });
      if (label) label.textContent = n === 1 ? 'Step 1 of 2 · The car' : 'Step 2 of 2 · How we reach you';
    };
    setStep(1);

    const next = $('[data-next]', form);
    if (next) next.addEventListener('click', () => {
      const bad = firstInvalid(s1);
      if (bad) { report(bad); return; }
      setStep(2);
      $('[data-step2] input', form).focus();
    });
    // Enter inside step 1 moves on instead of attempting a submit (which would flag step 2 as invalid)
    if (steps) s1.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); next.click(); }
    });
    const back = $('[data-back]', form);
    if (back) back.addEventListener('click', () => { setStep(1); $('select, input', s1).focus(); });

    $$('input[type=file]', form).forEach((inp) => inp.addEventListener('change', () => {
      const out = $('[data-files]', inp.closest('.upload'));
      const n = inp.files.length;
      out.innerHTML = n ? `${n} photo${n > 1 ? 's' : ''} added` : 'Add photos <em>(optional)</em>';
    }));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (steps && form.dataset.step === '1') { next.click(); return; }
      const bad = firstInvalid(form);
      if (bad) {
        if (steps && s1.contains(bad)) setStep(1);
        report(bad); return;
      }
      // Hand-off point for the platform's lead endpoint (AAN). Input stays in the form until it is reset.
      form.classList.add('is-done');
      const dialog = form.closest('dialog');
      if (dialog) dialog.classList.add('is-done');
      $('[data-reset]', form).focus();
    });
    $('[data-reset]', form).addEventListener('click', () => {
      form.reset(); form.classList.remove('is-done');
      const dialog = form.closest('dialog'); if (dialog) dialog.classList.remove('is-done');
      $$('[data-files]', form).forEach((o) => { o.innerHTML = 'Add photos <em>(optional)</em>'; });
      setStep(1);
      $('select, input', form).focus();
    });
  });

  /* ---------- 3. Offer drawer ---------- */
  const modal = $('#omodal');
  if (modal && modal.showModal) {
    let opener = null;
    const mMake = $('#m-make', modal), mModel = $('#m-model', modal);
    const open = (from, make, model) => {
      opener = from || null;
      if (make !== undefined) { mMake.value = make; mModel.value = model || ''; }
      modal.classList.remove('is-closing');
      modal.showModal();
      if (lenis) lenis.stop();
      $('#m-year', modal).focus();
    };
    const shut = () => { if (lenis) lenis.start(); if (opener) opener.focus({ preventScroll: true }); };
    modal.addEventListener('close', shut);
    const close = () => {
      if (!modal.open || modal.classList.contains('is-closing')) return;
      if (reduce.matches) { modal.close(); return; }
      modal.classList.add('is-closing');
      setTimeout(() => { modal.classList.remove('is-closing'); modal.close(); }, 280);
    };
    $$('[data-modal]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); open(a); }));
    $$('[data-make]').forEach((b) => b.addEventListener('click', () => open(b, b.dataset.make, b.dataset.model)));
    $('[data-mclose]', modal).addEventListener('click', close);
    modal.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  } else {
    // no <dialog>: make rows fall back to the closing form, prefilled
    $$('[data-make]').forEach((b) => b.addEventListener('click', () => {
      $('#c-make').value = b.dataset.make; $('#c-model').value = b.dataset.model || '';
      scrollToEl($('#valuation'), 'start'); $('#c-year').focus({ preventScroll: true });
    }));
  }

  /* ---------- 4. Header ---------- */
  const top = $('.top');
  const heroCard = $('.hero .card');
  // Desktop: the CTA shows once the hero card is above the screen (a rect check, so jumps and anchors count too).
  // Phones (≤640): the card sits below the first screen, so the CTA shows whenever the card is not in view, on load included.
  const phone = matchMedia('(max-width: 640px)');
  let cardInView = true;
  const setCta = () => {
    if (!heroCard) return;
    top.classList.toggle('show-cta', phone.matches ? !cardInView : heroCard.getBoundingClientRect().bottom < 0);
  };
  if (heroCard && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { cardInView = e.isIntersecting; setCta(); }).observe(heroCard);
  }
  const onScroll = () => {
    top.classList.toggle('is-stuck', scrollY > 24);
    setCta();
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
  phone.addEventListener('change', setCta);

  // Our part (§4): where scroll-driven animations are missing, rows come up from muted as they cross the reading line
  const oursRows = $$('.ours li');
  if (oursRows.length && !reduce.matches && 'IntersectionObserver' in window && !(window.CSS && CSS.supports('animation-timeline: view()'))) {
    root.classList.add('js-rows');
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      // read once it is above the line; muted again when it drops back below it
      e.target.classList.toggle('is-read', e.isIntersecting || e.boundingClientRect.top < 0);
    }), { rootMargin: '0px 0px -40% 0px' });
    oursRows.forEach((li) => io.observe(li));
    reduce.addEventListener('change', (e) => { if (e.matches) root.classList.remove('js-rows'); });
  }
  const menu = $('.menu');
  if (menu) {
    $$('a', menu).forEach((a) => a.addEventListener('click', () => { menu.open = false; }));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });
    document.addEventListener('click', (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  }

  /* ---------- 5. Make plate ---------- */
  const plate = $('.plate');
  if (plate) {
    const pics = $$('picture', plate);
    const rows = $$('[data-plate]');
    let cur = 0;
    const show = (i) => {
      if (i === cur) return;
      pics[cur].classList.remove('on'); rows[cur].closest('li').classList.remove('is-on');
      pics[i].classList.add('on'); rows[i].closest('li').classList.add('is-on');
      cur = i;
    };
    const hover = matchMedia('(hover: hover) and (pointer: fine)');
    rows.forEach((b) => {
      const i = +b.dataset.plate;
      b.addEventListener('focus', () => show(i));
      b.addEventListener('pointerenter', () => { if (hover.matches) show(i); });
    });
    // warm the other four before anyone points at a row
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return;
      $$('img', plate).forEach((i) => { i.loading = 'eager'; });
      o.disconnect();
    }, { rootMargin: '600px 0px' }).observe(plate);
  }

  /* ---------- 6. Motion: lines rise out of their masks ---------- */
  if (!root.classList.contains('js-motion')) return;
  try {
    const SPACE = /([ \t\n\r\f]+)/;
    const split = (el) => {
      const orig = [...el.childNodes];
      const words = [], frag = document.createDocumentFragment();
      let spaced = false;
      for (const node of orig) {
        if (node.nodeType === Node.TEXT_NODE) {
          for (const part of node.data.split(SPACE)) {
            if (!part) continue;
            if (SPACE.test(part)) { spaced = true; frag.append(part); continue; }
            const w = document.createElement('span'); w.textContent = part; w.mSpaced = spaced; spaced = false;
            frag.append(w); words.push(w);
          }
        } else { frag.append(node); node.mSpaced = spaced; spaced = false; words.push(node); }
      }
      el.replaceChildren(frag);
      const rows = []; let y0 = -Infinity;
      for (const w of words) { const y = w.getBoundingClientRect().top; if (y - y0 > 4) { rows.push([]); y0 = y; } rows[rows.length - 1].push(w); }
      const inners = rows.map((row) => {
        const ln = document.createElement('span'); ln.className = 'm-ln';
        const li = document.createElement('span'); li.className = 'm-li';
        row.forEach((w, k) => { if (k && w.mSpaced) li.append(' '); li.append(w); });
        ln.append(li); return li;
      });
      el.replaceChildren(...inners.map((li) => li.parentNode));
      return { inners, restore: () => el.replaceChildren(...orig) };
    };
    const rise = (el, { dur, step, delay = 0, axis = 'y', from }) => {
      if (!el || el.classList.contains('m-in')) return;
      const s = split(el);
      el.classList.add('m-in');
      const anims = s.inners.map((li, k) => li.animate(
        [{ transform: axis === 'x' ? `translateX(${from})` : `translateY(${from})` }, { transform: 'none' }],
        { duration: dur, delay: delay + k * step, easing: tok('--m-ease-lift'), fill: 'backwards' }));
      // hand the text back as it was once the last line lands: no fill owns the property afterwards
      Promise.all(anims.map((a) => a.finished)).then(s.restore, s.restore);
    };

    const go = () => {
      // hero: lines enter from the left inside the 1.7 s budget; the card never waits
      rise($('.hero h1'), { dur: tms('--m-hero-line'), step: tms('--m-hero-step'), axis: 'x', from: tok('--m-hero-from') });
      rise($('.hero .lead'), { dur: tms('--m-hero-lead'), step: tms('--m-hero-lead-step'), delay: tms('--m-hero-lead-at'), axis: 'x', from: tok('--m-hero-from') });
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return; io.unobserve(e.target);
        rise(e.target, { dur: tms('--m-line'), step: tms('--m-line-step'), from: tok('--m-rise-from') });
      }), { rootMargin: '0px 0px -12% 0px' });
      $$('main h2.display').filter((h) => !h.closest('.hero')).forEach((h) => io.observe(h));
      root.classList.add('m-ready');
    };
    (document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 900))]) : Promise.resolve()).then(go);
    // leaving reduced motion off mid-visit is fine; turning it on reveals everything at once
    reduce.addEventListener('change', (e) => { if (e.matches) { root.classList.remove('js-motion'); $$('.m-ln').forEach((x) => x.getAnimations && x.getAnimations().forEach((a) => a.finish())); } });
  } catch (err) {
    root.classList.remove('js-motion');
  }
})();
