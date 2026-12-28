/* ==========================================================================
   Saravana Kumar S — Portfolio OS
   Main interaction layer: loader, cursor, work showcase, sliders, insights.
   No dependencies. Loaded with `defer` after js/data.js.
   ========================================================================== */
(function () {
  'use strict';

  const doc = document;
  const root = doc.documentElement;
  const reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const fineQuery = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;
  let prefersReduced = !!(reduceQuery && reduceQuery.matches);
  let finePointer = !!(fineQuery && fineQuery.matches);
  const STATE = { ready: false };

  const $ = (sel, ctx) => (ctx || doc).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || doc).querySelectorAll(sel));
  const on = (target, type, handler, opts) => { if (target) target.addEventListener(type, handler, opts); };
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const pad2 = (n) => (n < 10 ? '0' + n : '' + n);
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const icon = (id, cls) => '<svg class="icon' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + id + '"></use></svg>';

  /* ========================================================================
     WORK SHOWCASE — rendered from window.PORTFOLIO_DATA (js/data.js)
     ======================================================================== */
  const PORTFOLIO = window.PORTFOLIO_DATA || { clients: [] };
  const clients = Array.isArray(PORTFOLIO.clients) ? PORTFOLIO.clients : [];
  const clientsById = {};
  clients.forEach((client) => { clientsById[client.id] = client; });

  const GLYPHS = {
    allu: 'A',
    bertandtom: 'bt',
    brewcity: 'BC',
    raks: 'R',
    robros: 'R',
    zampin: 'Z'
  };

  const casePanel = $('#caseStudy');
  const clientTabs = $$('.client-tab');
  /* Clones of the last / first slides that sit before and after the real set
     so the looping coverflow always has neighbours on both sides of centre. */
  const LOOP_CLONES = 4;
  let activeSlider = null;
  let insightObserver = null;
  let activeClientId = null;

  /* ------------------------------------------------------------------------
     Slide cards
     ------------------------------------------------------------------------ */
  /* Card labels, CTAs, icons and hover cues per slide kind. */
  const KIND_META = {
    REEL: { label: 'Reel', cta: 'Watch on Instagram', icon: 'instagram', zoom: 'Play reel', zoomIcon: 'play' },
    POST: { label: 'Post', cta: 'Watch on Instagram', icon: 'instagram', zoom: 'View post', zoomIcon: 'arrow-up-right' },
    POSTER: { label: 'Poster', cta: 'Open poster on Drive', icon: 'layers', zoom: 'Open poster', zoomIcon: 'arrow-up-right' },
    LOOK: { label: 'Look', cta: 'Open look on Drive', icon: 'layers', zoom: 'Open look', zoomIcon: 'arrow-up-right' },
    CAMPAIGN: { label: 'Campaign', cta: 'Open campaign on Drive', icon: 'layers', zoom: 'Open creative', zoomIcon: 'arrow-up-right' },
    DECK: { label: 'Slides', cta: 'Open file on Drive', icon: 'layers', zoom: 'Open file', zoomIcon: 'arrow-up-right' },
    PRODUCT: { label: 'Product', cta: 'Open project folder', icon: 'layers', zoom: 'Open project', zoomIcon: 'arrow-up-right' },
    VISUAL: { label: 'Visual', cta: 'Open project folder', icon: 'layers', zoom: 'Open project', zoomIcon: 'arrow-up-right' },
    CASE: { label: 'Case file', cta: 'Visit website', icon: 'layers', zoom: 'Open project', zoomIcon: 'arrow-up-right' }
  };
  function slideKind(slide) { return KIND_META[slide.kind] || KIND_META.CASE; }
  function slideCta(slide) {
    if (slide.kind === 'CASE' && /drive\.google\.com/i.test(slide.url)) return 'Open project folder';
    return slideKind(slide).cta;
  }
  function slideKindLabel(slide) { return slideKind(slide).label; }
  function slideKindIcon(slide) { return slideKind(slide).icon; }

  function slideTitle(slide) {
    return slide.title || slide.caption || '';
  }

  function slideCardHTML(client, slide, index, total, isClone) {
    const cta = slideCta(slide);
    const glyph = GLYPHS[client.id] || client.name.charAt(0).toUpperCase();
    const kindLabel = slideKindLabel(slide);
    const title = slideTitle(slide);
    const cloneClass = isClone ? ' slide-card--clone' : '';
    const cloneAttrs = isClone ? ' tabindex="-1" aria-hidden="true"' : '';
    const glyphSizeClass = glyph.length > 1 ? ' slide-card__glyph--sm' : '';
    const hasThumb = !!slide.thumb;
    const meta = slideKind(slide);
    /* Instagram cards zoom their cover and float a play / view pill while hovered
       (or focused from the keyboard). The pill is decorative — the link's own text
       already says "Watch on Instagram". Drive/photo cards reuse the same cue with
       the label from KIND_META. */
    const artHTML = hasThumb
      ? '<span class="slide-card__art slide-card__art--media" aria-hidden="true">' +
          '<img class="slide-card__thumb" src="' + esc(slide.thumb) + '" width="560" height="700" alt="" loading="lazy" decoding="async" draggable="false">' +
        '</span>' +
        '<span class="slide-card__veil" aria-hidden="true"></span>' +
        '<span class="slide-card__zoom" aria-hidden="true">' +
          '<span class="slide-card__zoom-dot">' + icon(meta.zoomIcon) + '</span>' +
          '<span class="slide-card__zoom-text">' + meta.zoom + '</span>' +
        '</span>'
      : '<span class="slide-card__art" aria-hidden="true">' +
          '<span class="slide-card__glyph' + glyphSizeClass + '">' + esc(glyph) + '</span>' +
          '<span class="slide-card__orbit"></span>' +
          '<span class="slide-card__play">' + icon('arrow-up-right') + '</span>' +
        '</span>';

    return (
      '<a class="slide-card theme-' + esc(client.theme) + (hasThumb ? ' has-thumb' : '') + (slide.kind === 'REEL' ? ' slide-card--reel' : '') + cloneClass + '"' +
        ' href="' + esc(slide.url) + '" target="_blank" rel="noopener noreferrer"' +
        (hasThumb ? '' : ' data-cursor="Open"') +
        /* The link's accessible name is its own visible text (kind, client, title,
           CTA, slide counter) so it always matches what is on screen. */
        ' draggable="false"' + cloneAttrs + '>' +
        '<span class="slide-card__top">' +
          '<span class="slide-card__kind">' + icon(slideKindIcon(slide)) + '<span>' + esc(kindLabel) + '</span></span>' +
          '<span class="slide-card__icon" aria-hidden="true"><img src="' + esc(client.logo) + '" width="28" height="28" alt="" loading="lazy" decoding="async" draggable="false"></span>' +
        '</span>' +
        artHTML +
        '<span class="slide-card__bottom">' +
          '<span class="slide-card__meta">' +
            '<span class="slide-card__eyebrow">' + esc(client.name) + '</span>' +
            '<strong class="slide-card__caption">' + esc(title) + '</strong>' +
          '</span>' +
          '<span class="slide-card__cta">' +
            '<span>' + esc(cta) + '</span>' +
            '<span class="slide-card__cta-end">' +
              '<span class="slide-card__num">' + pad2(index + 1) + ' / ' + pad2(total) + '</span>' +
              icon('arrow-up-right') +
            '</span>' +
            '<span class="sr-only"> — opens in a new tab.</span>' +
          '</span>' +
        '</span>' +
      '</a>'
    );
  }

  /* ------------------------------------------------------------------------
     Insight graph (indexed before / after from portfolio-reported lifts)
     ------------------------------------------------------------------------ */
  function insightMetricHTML(opts, scaleMax) {
    const lift = Math.max(0, Number(opts.lift) || 0);
    const beforeWidth = ((100 / scaleMax) * 100).toFixed(2) + '%';
    const afterWidth = (((100 + lift) / scaleMax) * 100).toFixed(2) + '%';
    const afterValue = 100 + lift;

    return (
      '<div class="metric metric--' + opts.kind + '">' +
        '<div class="metric__head">' +
          '<div>' +
            '<span class="metric__name">' + esc(opts.name) + '</span>' +
            '<span class="metric__sub">' + esc(opts.blurb) + '</span>' +
          '</div>' +
          '<span class="metric__lift"><span aria-hidden="true">+' + lift + '%</span><span class="sr-only">up ' + lift + ' percent</span></span>' +
        '</div>' +
        '<div class="metric__rows" role="group" aria-label="' + esc(opts.name + ' indexed comparison. Before 100. After ' + afterValue + '.') + '">' +
          '<div class="metric__row">' +
            '<span class="metric__tag">Before</span>' +
            '<span class="metric__track"><span class="metric__fill metric__fill--before" style="--w:' + beforeWidth + ';--delay:0ms"></span></span>' +
            '<span class="metric__val">100</span>' +
          '</div>' +
          '<div class="metric__row">' +
            '<span class="metric__tag metric__tag--after">After</span>' +
            '<span class="metric__track"><span class="metric__fill metric__fill--after" style="--w:' + afterWidth + ';--delay:140ms"></span></span>' +
            '<span class="metric__val metric__val--after">' + afterValue + '</span>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function insightHTML(client) {
    const views = Math.max(0, Number(client.metrics && client.metrics.views) || 0);
    const clicks = Math.max(0, Number(client.metrics && client.metrics.clicks) || 0);
    const scaleMax = 100 + Math.max(views, clicks, 1);
    const platformNote = client.platform === 'instagram' ? 'Instagram Insights' : 'Instagram Insights · reported lift';

    return (
      '<div class="insight" data-insight>' +
        '<div class="insight__head">' +
          '<div>' +
            '<p class="insight__eyebrow">' + icon('trend') + '<span>' + platformNote + '</span></p>' +
            '<h4 class="insight__title">Before &amp; after the content shift</h4>' +
          '</div>' +
          '<p class="insight__note">Indexed preview<br>Before = 100 &nbsp;·&nbsp; After = 100 + lift</p>' +
        '</div>' +
        '<div class="insight__grid">' +
          insightMetricHTML({
            kind: 'views',
            name: 'Video Views',
            blurb: 'Views on Instagram · after vs before',
            lift: views
          }, scaleMax) +
          insightMetricHTML({
            kind: 'clicks',
            name: 'Link Clicks',
            blurb: 'Taps on links · after vs before',
            lift: clicks
          }, scaleMax) +
        '</div>' +
        '<p class="insight__foot">' +
          'Lifts reported in Saravana\'s portfolio deck: <strong>video views +' + views + '%</strong> and <strong>link clicks +' + clicks + '%</strong>. ' +
          'This indexed preview keeps both measures on one honest scale — before = 100, after = 100 + the reported lift. ' +
          'Live Instagram Insights screenshots can be dropped in as they become available.' +
        '</p>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------------
     Case study markup
     ------------------------------------------------------------------------ */
  function caseHTML(client) {
    const slides = Array.isArray(client.slides) ? client.slides : [];
    const total = slides.length;
    const cloneCount = Math.min(LOOP_CLONES, total);

    const links = (client.links || []).map((link) => (
      '<a class="btn ' + (link.primary ? 'btn--ink' : 'btn--line') + ' btn--small" href="' + esc(link.url) + '"' +
        ' target="_blank" rel="noopener noreferrer" data-cursor="Open"' +
        ' aria-label="' + esc(link.label + ' — opens in a new tab') + '">' +
        '<span>' + esc(link.label) + '</span>' +
        '<span class="btn__icon">' + icon('arrow-up-right') + '</span>' +
      '</a>'
    )).join('');

    /* Coverflow loop: the last few slides are cloned in front of the real set
       and the first few after it, so the centre card always has neighbours on
       both sides while looping. Clones are decorative (aria-hidden, skipped in
       the tab order) and hidden entirely in the static reduced-motion rail. */
    let cards = '';
    for (let i = total - cloneCount; i < total; i += 1) {
      cards += slideCardHTML(client, slides[i], i, total, true);
    }
    slides.forEach((slide, index) => {
      cards += slideCardHTML(client, slide, index, total, false);
    });
    for (let i = 0; i < cloneCount; i += 1) {
      cards += slideCardHTML(client, slides[i], i, total, true);
    }

    const story = (client.description || []).map((paragraph) => '<p>' + esc(paragraph) + '</p>').join('');
    const deliverables = (client.deliverables || []).map((item) => '<li>' + esc(item) + '</li>').join('');
    const tags = (client.tags || []).map((tag) => '<span>' + esc(tag) + '</span>').join('');

    return (
      '<div class="case__head">' +
        '<div class="case__identity">' +
          '<span class="case__logo"><img src="' + esc(client.logo) + '" width="68" height="68" alt="' + esc(client.name + ' logo') + '"></span>' +
          '<div>' +
            '<p class="case__kicker">' + esc(client.kicker) + '</p>' +
            '<h3 class="case__name">' + esc(client.name) + '</h3>' +
            '<p class="case__role">' + esc(client.role) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="case__links">' + links + '</div>' +
      '</div>' +
      '<p class="case__lead">' + esc(client.lead) + '</p>' +
      '<div class="slides' + (total === 1 ? ' is-single' : '') + '" data-slider data-clones="' + cloneCount + '">' +
        '<div class="slides__viewport" data-slider-viewport>' +
          '<div class="slides__track" data-slider-track>' + cards + '</div>' +
        '</div>' +
        '<div class="slides__bar">' +
          '<button class="slider-btn" type="button" data-slider-prev aria-label="Previous slide for ' + esc(client.name) + '">' + icon('arrow-left') + '</button>' +
          '<div class="slides__progress" aria-hidden="true"><span data-slider-progress></span></div>' +
          '<span class="slides__count" aria-hidden="true"><strong data-slider-current>01</strong> / ' + pad2(total) + '</span>' +
          '<button class="slider-toggle" type="button" data-slider-toggle aria-label="Pause automatic slideshow" aria-pressed="false">' + icon('pause') + '</button>' +
          '<button class="slider-btn" type="button" data-slider-next aria-label="Next slide for ' + esc(client.name) + '">' + icon('arrow-right') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="case__details">' +
        '<div class="case__story">' +
          '<p class="case__label">The story</p>' + story +
        '</div>' +
        '<div class="case__side">' +
          '<div class="case__block">' +
            '<p class="case__label">What I delivered</p>' +
            '<ul class="case__deliverables">' + deliverables + '</ul>' +
          '</div>' +
          '<div class="case__block">' +
            '<p class="case__label">Focus areas</p>' +
            '<div class="case__tags">' + tags + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      (client.metrics ? insightHTML(client) : '')
    );
  }

  /* ------------------------------------------------------------------------
     Slider — looping 3D coverflow with drag, arrows, pause + static fallback
     ------------------------------------------------------------------------ */
  /* Each distance from the centre card (0 = centre, 1 = next seat out, …)
     has its own seat: horizontal offset in card widths, scale, rotateY,
     translateZ, vertical drop, opacity and brightness. */
  const CF_XU = [0, 0.70, 1.32, 1.84];
  const CF_SCALE = [1, 0.86, 0.73, 0.62];
  const CF_ROT = [0, 11, 16, 20];
  const CF_Z = [0, -24, -52, -84];
  const CF_DROP = [0, 7, 12, 17];
  const CF_ALPHA = [1, 1, 0.96, 0.88];
  const CF_BRIGHT = [1, 0.93, 0.84, 0.74];

  class Slider {
    constructor(rootEl, total) {
      this.root = rootEl;
      this.total = total;
      this.viewport = $('[data-slider-viewport]', rootEl);
      this.track = $('[data-slider-track]', rootEl);
      this.allCards = $$('.slide-card', this.track);
      this.cards = this.allCards.filter((card) => !card.classList.contains('slide-card--clone'));
      this.currentEl = $('[data-slider-current]', rootEl);
      this.progressEl = $('[data-slider-progress]', rootEl);
      this.prevBtn = $('[data-slider-prev]', rootEl);
      this.nextBtn = $('[data-slider-next]', rootEl);
      this.toggleBtn = $('[data-slider-toggle]', rootEl);

      this.cloneCount = clamp(
        parseInt(rootEl.getAttribute('data-clones'), 10) || 0,
        0,
        Math.max(0, Math.floor((this.allCards.length - total) / 2))
      );
      /* DOM index of the card sitting in the centre seat. It starts on the
         first real card (after the leading clones) and wraps silently once a
         step lands on a clone at either end of the repeated list. */
      this.virtual = this.cloneCount;
      this.cardW = 0;
      this.depth = 1;
      this.trackH = 0;
      this.interval = 3400;
      this.reduced = prefersReduced;
      this.timer = null;
      this.settleTimer = null;
      this.pendingSettle = false;
      this.focusAfterSettle = false;
      this.playing = !prefersReduced;
      this.hovering = false;
      this.focusWithin = false;
      this.inView = false;
      this.dragging = false;
      this.moved = false;
      this.suppressClick = false;
      this.pointerId = null;
      this.startX = 0;
      this.startY = 0;
      this.startTime = 0;
      this.dragAxis = null;
      this.destroyed = false;

      if (prefersReduced || this.total < 2 || !this.viewport || !this.track || !this.cards.length) {
        this.root.classList.add('is-static');
        this.reduced = true;
        return;
      }

      this.ac = new AbortController();
      this.signal = { signal: this.ac.signal };
      this.root.classList.add('is-coverflow');
      this.measure(true);
      this.updateUI();
      this.bind();
      this.setPlaying(true);

      /* Late fonts or stylesheets can change the card size after first paint. */
      on(window, 'load', () => this.measure(), this.signal);
    }

    /* --- measuring + 3D layout --- */
    depthFor(vw, cw) {
      /* How many seats each side: limited by the widest fan that fits the
         stage, by 3D seats on desktop, and by the real card count so a short
         loop (6 cards) never shows the same card on both far sides. */
      if (this.total < 2) return 0;
      const cap = Math.min(3, Math.floor((this.total - 1) / 2));
      if (cap <= 0) return 0;
      if (vw < 560) return Math.min(1, cap);
      const need = (k) => (2 * CF_XU[k] + CF_SCALE[k]) * cw;
      if (cap >= 3 && need(3) <= vw - 4) return 3;
      if (cap >= 2 && need(2) <= vw - 4) return 2;
      return 1;
    }

    measure(instant) {
      if (this.destroyed || this.reduced) return;
      const ref = this.cards[0];
      if (!ref || !this.viewport || !this.track) return;
      const vw = this.viewport.clientWidth;
      const cw = ref.offsetWidth;
      const ch = ref.offsetHeight;
      if (!cw) return;
      const depth = this.depthFor(vw, cw);
      const h = Math.round(ch + 64);
      const changed = cw !== this.cardW || depth !== this.depth || h !== this.trackH;
      this.cardW = cw;
      this.depth = depth;
      if (h !== this.trackH) {
        this.trackH = h;
        this.track.style.height = h + 'px';
      }
      if (changed || instant) this.layout(true);
    }

    cardTransform(d) {
      const a = Math.min(Math.abs(d), 3);
      const sign = d === 0 ? 0 : (d > 0 ? 1 : -1);
      const x = sign * this.cardW * CF_XU[a];
      return 'translate(-50%, -50%) perspective(1600px) ' +
        'translate3d(' + x.toFixed(1) + 'px, ' + CF_DROP[a] + 'px, ' + CF_Z[a] + 'px) ' +
        'rotateY(' + (-sign * CF_ROT[a]) + 'deg) scale(' + CF_SCALE[a] + ')';
    }

    /* Hidden seats and decorative clones are removed from the tab order and
       the accessibility tree; visible real cards are restored. */
    setHidden(card, hidden) {
      const off = hidden || card.classList.contains('slide-card--clone');
      if (off) {
        card.setAttribute('aria-hidden', 'true');
        card.setAttribute('tabindex', '-1');
        card.inert = true;
      } else {
        card.removeAttribute('aria-hidden');
        card.removeAttribute('tabindex');
        card.inert = false;
      }
    }

    layout(instant) {
      if (!this.track || this.reduced) return;
      const v = this.virtual;
      if (instant) this.root.classList.add('is-instant');
      this.allCards.forEach((card, j) => {
        const d = j - v;
        const a = Math.abs(d);
        if (a <= this.depth) {
          const slot = Math.min(a, 3);
          card.style.transform = this.cardTransform(d);
          card.style.zIndex = String(50 - a);
          card.style.opacity = String(CF_ALPHA[slot]);
          card.style.visibility = 'visible';
          card.style.pointerEvents = 'auto';
          card.style.setProperty('--cf-bright', String(CF_BRIGHT[slot]));
          card.style.willChange = 'transform, opacity';
          card.classList.toggle('is-current', d === 0);
          this.setHidden(card, false);
        } else {
          card.style.transform = this.cardTransform(d < 0 ? -(this.depth + 1) : (this.depth + 1));
          card.style.zIndex = '1';
          card.style.opacity = '0';
          card.style.visibility = 'hidden';
          card.style.pointerEvents = 'none';
          card.style.setProperty('--cf-bright', '0.85');
          card.style.willChange = '';
          card.classList.remove('is-current');
          this.setHidden(card, true);
        }
      });
      if (instant) {
        void this.track.offsetWidth;
        this.root.classList.remove('is-instant');
      }
    }

    currentIndex() {
      const c = this.cloneCount;
      return ((this.virtual - c) % this.total + this.total) % this.total;
    }

    updateUI() {
      const idx = this.currentIndex();
      if (this.currentEl) this.currentEl.textContent = pad2(idx + 1);
      if (this.progressEl) {
        const ratio = clamp((idx + 1) / this.total, 0, 1);
        this.progressEl.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      }
    }

    /* --- navigation --- */
    settle() {
      window.clearTimeout(this.settleTimer);
      this.settleTimer = null;
      this.pendingSettle = false;
      const c = this.cloneCount;
      /* Slots are identical modulo the real set, so swapping a clone for its
         real twin is invisible: the loop never jumps. */
      if (this.virtual >= c + this.total) this.virtual -= this.total;
      else if (this.virtual < c) this.virtual += this.total;
      this.layout(true);
      this.updateUI();
      this.focusCurrent();
    }

    focusCurrent() {
      if (!this.focusAfterSettle) return;
      this.focusAfterSettle = false;
      if (!this.viewport.contains(document.activeElement)) return;
      const real = this.cards[this.currentIndex()];
      if (real && real.style.visibility !== 'hidden') real.focus({ preventScroll: true });
    }

    step(direction, fromKey) {
      if (this.destroyed || this.reduced) return;
      if (this.pendingSettle) this.settle();
      window.clearTimeout(this.settleTimer);
      this.virtual += direction;
      this.layout(false);
      this.updateUI();
      const c = this.cloneCount;
      const landedOnClone = this.virtual < c || this.virtual >= c + this.total;
      if (fromKey) this.focusAfterSettle = true;
      if (landedOnClone) {
        this.pendingSettle = true;
        this.settleTimer = window.setTimeout(() => { if (!this.destroyed) this.settle(); }, 940);
      } else {
        /* Active card is a real one right away. */
        this.focusCurrent();
      }
      this.schedule();
    }

    next(fromKey) {
      if (this.destroyed || this.reduced || this.dragging) return;
      this.step(1, fromKey);
    }

    prev(fromKey) {
      if (this.destroyed || this.reduced || this.dragging) return;
      this.step(-1, fromKey);
    }

    /* --- auto-play --- */
    canAuto() {
      return this.playing && !this.reduced && !this.hovering && !this.focusWithin &&
        !this.dragging && this.inView && !doc.hidden && !this.destroyed;
    }

    schedule() {
      window.clearTimeout(this.timer);
      this.timer = null;
      if (!this.canAuto()) return;
      this.timer = window.setTimeout(() => {
        this.timer = null;
        if (!this.canAuto()) return;
        this.next();
        this.schedule();
      }, this.interval);
    }

    setPlaying(play) {
      if (this.reduced) return;
      this.playing = !!play;
      if (this.toggleBtn) {
        this.toggleBtn.classList.toggle('is-paused', !this.playing);
        this.toggleBtn.setAttribute('aria-label', this.playing ? 'Pause automatic slideshow' : 'Play automatic slideshow');
        this.toggleBtn.setAttribute('aria-pressed', this.playing ? 'false' : 'true');
        this.toggleBtn.innerHTML = icon(this.playing ? 'pause' : 'play');
      }
      this.schedule();
    }

    /* --- events --- */
    bind() {
      const sig = this.signal;

      on(this.prevBtn, 'click', () => { this.prev(); this.schedule(); }, sig);
      on(this.nextBtn, 'click', () => { this.next(); this.schedule(); }, sig);
      on(this.toggleBtn, 'click', () => { this.setPlaying(!this.playing); }, sig);

      on(this.track, 'transitionend', (event) => {
        if (!this.pendingSettle) return;
        if (event.propertyName !== 'transform') return;
        const target = event.target;
        if (target && target.classList && target.classList.contains('slide-card')) this.settle();
      }, sig);

      on(this.viewport, 'keydown', (event) => {
        if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'ArrowLeft') { event.preventDefault(); this.prev(true); }
        else if (event.key === 'ArrowRight') { event.preventDefault(); this.next(true); }
      }, sig);

      on(this.root, 'mouseenter', () => {
        this.hovering = true;
        this.schedule();
      }, sig);
      on(this.root, 'mouseleave', () => {
        this.hovering = false;
        this.schedule();
      }, sig);

      on(this.viewport, 'focusin', () => {
        this.focusWithin = true;
        this.schedule();
      }, sig);
      on(this.viewport, 'focusout', (event) => {
        if (!this.viewport.contains(event.relatedTarget)) {
          this.focusWithin = false;
          this.focusAfterSettle = false;
          this.schedule();
        }
      }, sig);

      /* click suppression after a real drag */
      on(this.viewport, 'click', (event) => {
        if (this.suppressClick) {
          event.preventDefault();
          event.stopPropagation();
          this.suppressClick = false;
        }
      }, Object.assign({ capture: true }, sig));

      /* pointer drag / swipe */
      on(this.viewport, 'pointerdown', (event) => this.onPointerDown(event), sig);
      on(window, 'pointermove', (event) => this.onPointerMove(event), sig);
      on(window, 'pointerup', (event) => this.onPointerUp(event, false), sig);
      on(window, 'pointercancel', (event) => this.onPointerUp(event, true), sig);

      /* vertical page scroll & drag images */
      on(this.viewport, 'dragstart', (event) => event.preventDefault(), sig);

      /* pause when offscreen */
      if ('IntersectionObserver' in window) {
        this.io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => { this.inView = entry.isIntersecting; });
          this.schedule();
        }, { threshold: 0.12 });
        this.io.observe(this.root);
      } else {
        this.inView = true;
      }

      /* re-measure when sizes change (breakpoint, font load, etc.) */
      if ('ResizeObserver' in window) {
        this.ro = new ResizeObserver(() => {
          if (this.destroyed) return;
          this.measure();
        });
        this.ro.observe(this.viewport);
      } else {
        on(window, 'resize', () => this.measure(), sig);
      }

      on(doc, 'visibilitychange', () => this.schedule(), sig);
    }

    onPointerDown(event) {
      if (this.reduced) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (event.target && event.target.closest && event.target.closest('button')) return;
      if (this.pointerId !== null) return;
      if (this.pendingSettle) this.settle();

      this.pointerId = event.pointerId;
      this.startX = event.clientX;
      this.startY = event.clientY;
      this.startTime = Date.now();
      this.moved = false;
      this.dragging = false;
      this.dragAxis = null;
      this.schedule();
    }

    onPointerMove(event) {
      if (this.pointerId === null || event.pointerId !== this.pointerId) return;
      const dx = event.clientX - this.startX;
      const dy = event.clientY - this.startY;

      if (!this.dragAxis) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          /* vertical intent — let the page scroll */
          this.resetPointer();
          return;
        }
        this.dragAxis = 'x';
        this.dragging = true;
        this.moved = true;
        this.root.classList.add('is-dragging');
        this.viewport.classList.add('is-dragging');
        this.schedule();
      }

      if (event.cancelable) event.preventDefault();
      /* Light resistance so the whole stage follows the finger / pointer. */
      const eased = Math.sign(dx) * Math.pow(Math.min(Math.abs(dx), 180), 0.86) * 0.62;
      this.track.style.transform = 'translate3d(' + eased.toFixed(1) + 'px, 0, 0)';
    }

    onPointerUp(event, cancelled) {
      if (this.pointerId === null || event.pointerId !== this.pointerId) return;
      const wasDragging = this.dragging;
      const dx = (event.clientX || this.startX) - this.startX;
      const dt = Date.now() - this.startTime;
      this.resetPointer();
      this.track.style.transform = '';

      if (!wasDragging) return;

      if (cancelled) {
        this.schedule();
        return;
      }

      const threshold = Math.min(64, Math.max(34, this.cardW * 0.16));
      const fling = Math.abs(dx) > 18 && dt < 280;
      let direction = 0;
      if (dx < 0 && (Math.abs(dx) > threshold || fling)) direction = 1;
      else if (dx > 0 && (Math.abs(dx) > threshold || fling)) direction = -1;

      if (direction !== 0) {
        this.suppressClick = true;
        window.setTimeout(() => { this.suppressClick = false; }, 90);
        if (direction === 1) this.next();
        else this.prev();
      }
      this.schedule();
    }

    resetPointer() {
      this.pointerId = null;
      this.dragging = false;
      this.dragAxis = null;
      if (this.viewport) {
        this.viewport.classList.remove('is-dragging');
        this.root.classList.remove('is-dragging');
      }
    }

    destroy() {
      this.destroyed = true;
      window.clearTimeout(this.timer);
      this.timer = null;
      window.clearTimeout(this.settleTimer);
      this.settleTimer = null;
      if (this.ac) this.ac.abort();
      if (this.io) this.io.disconnect();
      if (this.ro) this.ro.disconnect();
    }
  }

  /* ------------------------------------------------------------------------
     Insight reveal observer
     ------------------------------------------------------------------------ */
  function initInsight(el) {
    if (!el) return;
    if (!('IntersectionObserver' in window) || prefersReduced) {
      el.classList.add('is-inview');
      return;
    }
    insightObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          if (insightObserver) insightObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -4% 0px' });
    insightObserver.observe(el);
  }

  /* ------------------------------------------------------------------------
     Client switching
     ------------------------------------------------------------------------ */
  function selectClient(id, opts) {
    opts = opts || {};
    const client = clientsById[id];
    if (!client || !casePanel) return;
    if (activeClientId === id && !opts.force) return;
    activeClientId = id;

    if (activeSlider) {
      activeSlider.destroy();
      activeSlider = null;
    }
    if (insightObserver) {
      insightObserver.disconnect();
      insightObserver = null;
    }

    clientTabs.forEach((tab) => {
      const isActive = tab.getAttribute('data-client') === id;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
      tab.setAttribute('tabindex', isActive ? '0' : '-1');
      if (isActive) casePanel.setAttribute('aria-labelledby', tab.id);
    });

    casePanel.innerHTML = caseHTML(client);

    if (opts.animate !== false && !prefersReduced) {
      casePanel.classList.remove('is-entering');
      void casePanel.offsetWidth;
      casePanel.classList.add('is-entering');
    }

    const sliderEl = $('[data-slider]', casePanel);
    if (sliderEl) activeSlider = new Slider(sliderEl, client.slides.length);
    initInsight($('.insight', casePanel));
  }

  function initWork() {
    if (!casePanel || !clients.length) return;

    clientTabs.forEach((tab, i) => {
      on(tab, 'click', () => {
        selectClient(tab.getAttribute('data-client'), { force: true });
      });
      on(tab, 'keydown', (event) => {
        const key = event.key;
        let target = null;
        const last = clientTabs.length - 1;
        if (key === 'ArrowRight' || key === 'ArrowDown') target = clientTabs[(i + 1) % clientTabs.length];
        else if (key === 'ArrowLeft' || key === 'ArrowUp') target = clientTabs[(i - 1 + clientTabs.length) % clientTabs.length];
        else if (key === 'Home') target = clientTabs[0];
        else if (key === 'End') target = clientTabs[last];
        if (!target) return;
        event.preventDefault();
        target.focus();
        selectClient(target.getAttribute('data-client'));
      });
    });

    on(doc, 'visibilitychange', () => {
      if (activeSlider) activeSlider.schedule();
    });

    if (reduceQuery && reduceQuery.addEventListener) {
      reduceQuery.addEventListener('change', (event) => {
        prefersReduced = event.matches;
        if (activeSlider) {
          activeSlider.destroy();
          activeSlider = null;
        }
        if (activeClientId) selectClient(activeClientId, { force: true, animate: false });
      });
    }

    /* Initial client */
    const initial = clientTabs.find((tab) => tab.classList.contains('is-active'));
    selectClient((initial && initial.getAttribute('data-client')) || clients[0].id, { force: true, animate: false });
  }

  /* ========================================================================
     LOADER + SITE READY
     ======================================================================== */
  function revealSite() {
    if (STATE.ready) return;
    STATE.ready = true;
    const body = doc.body;
    root.classList.remove('is-loading');
    body.classList.remove('is-loading');
    body.classList.add('is-ready');
    window.dispatchEvent(new Event('experience:ready'));

    /* If someone opens a deep link, scroll once the curtain has lifted */
    if (window.location.hash && window.location.hash.length > 1) {
      let id = window.location.hash.slice(1);
      try { id = decodeURIComponent(id); } catch (err) { /* keep raw */ }
      const target = doc.getElementById(id);
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }, 860);
      }
    }
  }

  function initPreloader() {
    const pre = $('#preloader');
    const bar = $('#preloaderBar');
    const count = $('#preloaderCount');
    const status = $('#preloaderStatus');

    if (!pre || prefersReduced) {
      if (pre) {
        pre.classList.add('is-hidden');
        pre.setAttribute('aria-hidden', 'true');
      }
      revealSite();
      return;
    }

    const startTime = performance.now();
    const minTime = 1450;
    const messages = ['Loading the good stuff', 'Warming up the stage', 'Gathering the reels', 'Almost showtime'];
    let progress = 0;
    let loaded = doc.readyState === 'complete';
    let finished = false;

    function paint() {
      const p = Math.round(clamp(progress, 0, 100));
      if (count) count.textContent = pad2(p);
      if (bar) bar.style.transform = 'scaleX(' + clamp(progress / 100, 0, 1) + ')';
      if (status) status.textContent = messages[Math.min(messages.length - 1, Math.floor(p / 26))];
    }

    function finish() {
      if (finished) return;
      finished = true;
      progress = 100;
      paint();
      if (status) status.textContent = 'Ready';
      pre.classList.add('is-done');
      pre.setAttribute('aria-hidden', 'true');
      revealSite();
      window.setTimeout(() => { pre.classList.add('is-hidden'); }, 1000);
    }

    on(window, 'load', () => { loaded = true; });

    function tick(now) {
      if (finished) return;
      const elapsed = now - startTime;
      if (elapsed >= 3600) { finish(); return; }

      /* Once loaded (or after a short grace period), glide to 100 */
      const canFinish = elapsed >= minTime && (loaded || elapsed >= 2250);
      if (canFinish) {
        progress += (100 - progress) * 0.085 + 0.32;
        if (progress >= 99.4) { finish(); return; }
      } else {
        const ratio = clamp(elapsed / minTime, 0, 1);
        const desired = 14 + 74 * (1 - Math.pow(1 - ratio, 2.1));
        progress += (desired - progress) * 0.14;
      }
      paint();
      requestAnimationFrame(tick);
    }

    paint();
    requestAnimationFrame(tick);

    /* Safety net for background tabs where requestAnimationFrame is throttled */
    window.setTimeout(() => { if (!finished) { loaded = true; finish(); } }, 4200);
  }

  /* ========================================================================
     HERO TITLE — keep the single-line name inside the copy column
     (CSS sizes it with container query units; this is the overflow guard
     for fallback fonts and late font swaps)
     ======================================================================== */
  function initHeroTitleFit() {
    const title = $('#heroTitle');
    const line = title ? $('.hero__line', title) : null;
    if (!title || !line) return;

    function fit() {
      title.style.fontSize = '';
      const available = line.clientWidth;
      const needed = line.scrollWidth;
      if (!available || needed <= available) return;
      const size = parseFloat(window.getComputedStyle(title).fontSize) || 0;
      if (size) title.style.fontSize = (size * (available / needed) * 0.985).toFixed(2) + 'px';
    }

    let raf = 0;
    const schedule = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(fit);
    };

    fit();
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(fit).catch(() => {});
    on(window, 'resize', schedule);
    on(window, 'load', fit);
  }

  /* ========================================================================
     HEADER + MOBILE MENU
     ======================================================================== */
  function initHeader() {
    const body = doc.body;
    const header = $('#siteHeader');
    const toggle = $('#menuToggle');
    const menu = $('#mobileMenu');
    if (!header || !toggle || !menu) return;

    function setMenu(open, returnFocus) {
      body.classList.toggle('menu-open', open);
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');

      if (open) {
        const first = $('a[href]', menu);
        window.setTimeout(() => {
          if (body.classList.contains('menu-open') && first) first.focus({ preventScroll: true });
        }, 360);
      } else if (returnFocus) {
        toggle.focus({ preventScroll: true });
      }
    }

    on(toggle, 'click', () => {
      setMenu(!body.classList.contains('menu-open'), false);
    });

    $$('a[href]', menu).forEach((link) => {
      on(link, 'click', () => setMenu(false, false));
    });

    on(doc, 'keydown', (event) => {
      if (event.key === 'Escape' && body.classList.contains('menu-open')) {
        setMenu(false, true);
      }
    });

    on(menu, 'keydown', (event) => {
      if (event.key !== 'Tab' || !body.classList.contains('menu-open')) return;
      const items = $$('a[href], button:not([disabled])', menu).filter((el) => el.offsetWidth > 0 || el.offsetHeight > 0);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    on(window, 'resize', () => {
      if (window.innerWidth > 960 && body.classList.contains('menu-open')) setMenu(false, false);
    });

    if (menu.classList.contains('is-open')) setMenu(false, false);
  }

  /* ========================================================================
     CUSTOM TRAILING CURSOR (desktop + fine pointer only)
     ======================================================================== */
  function initCursor() {
    const cursor = $('#cursor');
    if (!cursor || !finePointer || prefersReduced) return;

    const ring = $('.cursor__ring', cursor);
    const dot = $('.cursor__dot', cursor);
    const label = $('#cursorLabel', cursor);
    if (!ring || !dot || !label) return;

    const hoverSelector = 'a, button, [role="tab"], select, summary, .service-card, .mini-card';
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let active = false;
    let rafId = null;

    root.classList.add('has-cursor');

    function updateState(target) {
      if (!target || !target.closest) {
        cursor.classList.remove('is-label', 'is-hover', 'is-text');
        return;
      }
      const labelled = target.closest('[data-cursor]');
      const textField = target.closest('input:not([type="checkbox"]):not([type="radio"]), textarea');
      const hoverable = target.closest(hoverSelector);
      cursor.classList.toggle('is-label', !!labelled);
      cursor.classList.toggle('is-text', !labelled && !!textField);
      cursor.classList.toggle('is-hover', !labelled && !textField && !!hoverable);
      if (labelled) label.textContent = labelled.getAttribute('data-cursor') || 'View';
    }

    on(window, 'pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!active) {
        active = true;
        ringX = mouseX;
        ringY = mouseY;
        cursor.classList.add('is-active');
      }
      dot.style.transform = 'translate3d(' + mouseX + 'px, ' + mouseY + 'px, 0)';
      updateState(event.target);
    }, { passive: true });

    on(window, 'pointerdown', (event) => {
      if (event.pointerType === 'touch') return;
      cursor.classList.add('is-down');
      updateState(event.target);
    }, { passive: true });

    on(window, 'pointerup', (event) => {
      if (event.pointerType === 'touch') return;
      cursor.classList.remove('is-down');
    }, { passive: true });

    on(doc, 'mouseleave', () => {
      active = false;
      cursor.classList.remove('is-active', 'is-down');
    });

    on(doc, 'mouseenter', () => {
      if (mouseX || mouseY) cursor.classList.add('is-active');
    });

    on(window, 'blur', () => cursor.classList.remove('is-active', 'is-down'));

    function loop() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = 'translate3d(' + ringX.toFixed(2) + 'px, ' + ringY.toFixed(2) + 'px, 0)';
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    /* Stop the loop if motion preference changes mid-session */
    if (reduceQuery && reduceQuery.addEventListener) {
      reduceQuery.addEventListener('change', (event) => {
        if (event.matches) {
          cancelAnimationFrame(rafId);
          root.classList.remove('has-cursor');
          cursor.classList.remove('is-active');
        }
      });
    }
  }

  /* ========================================================================
     MAGNETIC BUTTONS + SUBTLE TILT
     ======================================================================== */
  function initMagnetic() {
    if (!finePointer || prefersReduced) return;
    $$('.magnetic').forEach((el) => {
      const strength = 0.16;
      on(el, 'pointermove', (event) => {
        if (event.pointerType === 'touch') return;
        const rect = el.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        el.style.transform = 'translate(' + (x * strength).toFixed(2) + 'px, ' + (y * strength).toFixed(2) + 'px)';
      });
      on(el, 'pointerleave', () => { el.style.transform = ''; });
    });
  }

  function initTilt() {
    if (!finePointer || prefersReduced) return;
    $$('[data-tilt]').forEach((el) => {
      on(el, 'pointerenter', (event) => {
        if (event.pointerType === 'touch') return;
        el.style.transition = 'transform 0.18s ease-out';
      });
      on(el, 'pointermove', (event) => {
        if (event.pointerType === 'touch') return;
        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = 'perspective(950px) rotateY(' + (px * 7).toFixed(2) + 'deg) rotateX(' + (-py * 7).toFixed(2) + 'deg)';
      });
      on(el, 'pointerleave', () => {
        el.style.transition = 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)';
        el.style.transform = '';
      });
    });
  }

  /* ========================================================================
     REVEALS + COUNT-UP
     ======================================================================== */
  function initReveal() {
    const els = $$('[data-reveal]');
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || prefersReduced) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    root.classList.add('reveal-ready');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -7% 0px' });
    els.forEach((el) => observer.observe(el));
  }

  function countUp(el) {
    const target = parseInt(el.getAttribute('data-count'), 10) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1500;
    let start = null;
    function step(now) {
      if (start === null) start = now;
      const p = clamp((now - start) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
  }

  function initCounts() {
    const els = $$('[data-count]');
    if (!els.length) return;

    function start() {
      if (!('IntersectionObserver' in window) || prefersReduced) return;
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            countUp(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.55 });
      els.forEach((el) => observer.observe(el));
    }

    if (STATE.ready) start();
    else window.addEventListener('experience:ready', start, { once: true });
  }

  /* ========================================================================
     SCROLL PROGRESS, HEADER STATE + ACTIVE NAV / DOCK
     ======================================================================== */
  function initScrollFx() {
    const header = $('#siteHeader');
    const progressBar = $('#scrollProgress');
    const sectionIds = ['home', 'about', 'expertise', 'work', 'experience', 'contact'];
    const sections = sectionIds.map((id) => doc.getElementById(id)).filter(Boolean);
    const navLinks = $$('.site-nav a[href^="#"]');
    const dockLinks = $$('.dock__item');
    let ticking = false;

    function setActive(id) {
      navLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
      });
      dockLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('data-dock') === id);
      });
    }

    function update() {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', scrollY > 24);

      const docHeight = doc.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? clamp(scrollY / docHeight, 0, 1) : 0;
      if (progressBar) progressBar.style.transform = 'scaleX(' + progress.toFixed(4) + ')';

      if (!sections.length) return;
      let current = sections[0].id;
      const probe = scrollY + window.innerHeight * 0.36;
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const top = rect.top + scrollY;
        const bottom = top + rect.height;
        if (probe >= top && probe < bottom) current = section.id;
      });
      if (scrollY < 60) current = 'home';
      if (window.innerHeight + scrollY >= doc.documentElement.scrollHeight - 6) {
        current = sections[sections.length - 1].id;
      }
      setActive(current);
    }

    function requestUpdate() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        update();
      });
    }

    on(window, 'scroll', requestUpdate, { passive: true });
    on(window, 'resize', requestUpdate);
    on(window, 'load', requestUpdate);
    update();
  }

  /* ========================================================================
     CLOCK, YEAR + COPY EMAIL + CONTACT FORM
     ======================================================================== */
  function initClock() {
    const targets = [$('#istClock'), $('#footerClock')].filter(Boolean);
    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    if (!targets.length) return;

    function update() {
      let time = '';
      try {
        time = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false
        }).format(new Date());
      } catch (err) {
        const now = new Date();
        const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
        time = pad2(ist.getHours()) + ':' + pad2(ist.getMinutes());
      }
      targets.forEach((el) => { el.textContent = time + ' IST'; });
    }
    update();
    window.setInterval(update, 30000);
  }

  function initCopyEmail() {
    const btn = $('#copyEmail');
    const toast = $('#toast');
    const toastText = $('#toastText');
    if (!btn) return;
    let toastTimer = null;
    let labelTimer = null;
    const labelEl = $('span', btn);
    const originalLabel = labelEl ? labelEl.textContent : 'Copy email address';

    function showToast(message) {
      if (!toast) return;
      if (toastText) toastText.textContent = message;
      toast.classList.add('is-visible');
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2600);
    }

    function legacyCopy(text) {
      const area = doc.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      doc.body.appendChild(area);
      area.select();
      let ok = false;
      try { ok = doc.execCommand('copy'); } catch (err) { ok = false; }
      doc.body.removeChild(area);
      return ok;
    }

    on(btn, 'click', () => {
      const text = btn.getAttribute('data-copy') || 'saravana305@gmail.com';

      function done(ok) {
        if (ok) {
          if (labelEl) labelEl.textContent = 'Copied to clipboard';
          showToast('Email copied — talk soon!');
          window.clearTimeout(labelTimer);
          labelTimer = window.setTimeout(() => {
            if (labelEl) labelEl.textContent = originalLabel;
          }, 2200);
        } else {
          showToast('Copy failed — email saravana305@gmail.com');
        }
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => done(true), () => done(legacyCopy(text)));
      } else {
        done(legacyCopy(text));
      }
    });
  }

  function initContactForm() {
    const form = $('#contactForm');
    const note = $('#formNote');
    if (!form) return;
    const defaultNote = note ? note.innerHTML : '';

    on(form, 'submit', (event) => {
      event.preventDefault();
      if (typeof form.checkValidity === 'function' && !form.checkValidity()) {
        if (typeof form.reportValidity === 'function') form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const topic = String(data.get('topic') || '').trim();
      const message = String(data.get('message') || '').trim();

      const subject = 'New project enquiry — ' + topic + ' — from ' + name;
      const bodyText =
        'Hi Saravana,\n\n' + message + '\n\n—\n' +
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Service: ' + topic + '\n';
      const mailto = 'mailto:saravana305@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyText);

      if (note) {
        note.classList.remove('is-error');
        note.classList.add('is-success');
        note.textContent = 'Opening your email app with the message pre-filled. If nothing happens, write to saravana305@gmail.com.';
      }
      window.location.href = mailto;

      window.setTimeout(() => {
        if (!note) return;
        note.classList.remove('is-success', 'is-error');
        note.innerHTML = defaultNote;
      }, 9000);
    });

    on(form, 'input', () => {
      if (!note) return;
      if (note.classList.contains('is-success') || note.classList.contains('is-error')) {
        note.classList.remove('is-success', 'is-error');
        note.innerHTML = defaultNote;
      }
    });
  }

  /* ========================================================================
     BOOT
     ======================================================================== */
  function init() {
    initClock();
    initPreloader();   /* must run first: controls body.is-loading / is-ready */
    initHeroTitleFit();
    initHeader();
    initCursor();
    initMagnetic();
    initTilt();
    initReveal();
    initCounts();
    initWork();
    initScrollFx();
    initCopyEmail();
    initContactForm();
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

})();
