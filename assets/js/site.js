(() => {
  // Единая точка контактов (обновите поля один раз — подхватятся на всех страницах сайта)
  window.SITE_CONTACTS = Object.assign({
    telegramUsername: 'RED404FOX',
    whatsappPhone: '79271566951',
    maxUrl: '',
    email: 'tehrez21@gmail.com'
  }, window.SITE_CONTACTS || {});

  const CONTACTS = window.SITE_CONTACTS;

  // ==================== STICKY HEADER SCROLL STATE ====================
  const topHeader = document.querySelector('header.top');
  const floatingCta = document.querySelector('.floating-cta');
  const isHomePage = document.body.classList.contains('home-page') || document.body.classList.contains('niche-landing');
  if (topHeader || floatingCta) {
    const syncHeader = () => {
      const y = window.scrollY;
      if (topHeader) topHeader.classList.toggle('is-scrolled', y > 18);
      if (floatingCta && isHomePage) {
        const showFloating = window.innerWidth > 960 || y > 520;
        floatingCta.classList.toggle('is-hero-hidden', !showFloating);
      }
    };
    window.addEventListener('scroll', syncHeader, { passive: true });
    window.addEventListener('resize', syncHeader, { passive: true });
    syncHeader();
  }

  // ==================== MOBILE QUICK CONTACT POPOVER ====================
  const mContactBtn = document.getElementById('m-contact-btn');
  const mContactSheet = document.getElementById('m-contact-sheet');
  function setContactSheet(open) {
    if (!mContactBtn || !mContactSheet) return;
    mContactSheet.hidden = !open;
    mContactBtn.setAttribute('aria-expanded', String(open));
  }
  if (mContactBtn && mContactSheet) {
    mContactBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setContactSheet(mContactSheet.hidden);
    });
    document.addEventListener('click', (e) => {
      if (!mContactSheet.hidden && !mContactSheet.contains(e.target) && e.target !== mContactBtn) {
        setContactSheet(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mContactSheet.hidden) setContactSheet(false);
    });
    mContactSheet.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setContactSheet(false));
    });
  }

  // ==================== DESKTOP HEADER CALL DROPDOWN ====================
  const callDrops = [...document.querySelectorAll('.ed-call-drop')];
  if (callDrops.length) {
    document.addEventListener('click', (e) => {
      callDrops.forEach((d) => {
        if (d.open && !d.contains(e.target)) d.open = false;
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        callDrops.forEach((d) => { d.open = false; });
      }
    });
    callDrops.forEach((d) => {
      d.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => { d.open = false; });
      });
    });
  }

  // ==================== HERO INTERACTIVE CHANNEL PICKER ====================
  const heroChannelMap = {
    avito: {
      lbl: 'Тестовое ведение Авито на 14 дней',
      val: 'Оформим объявления по 1-3 вашим услугам и 14 дней будем вести показы, ставки и отчёты. Работаем по договору ИП, оплата работы без возврата средств.',
      price: '20 000 ₽',
      tariff: 'Тестовое ведение Авито на 14 дней (20 000 ₽, без возврата)',
      href: '/uslugi/avito/',
      moreLabel: 'Подробнее о тестовом ведении Авито'
    },
    direct: {
      lbl: 'Тестовое ведение в Яндексе на 14 дней',
      val: 'Покажем вашу рекламу тем, кто прямо сейчас ищет ваши 1-3 услуги в Яндексе. Работаем по договору ИП, оплата работы без возврата средств.',
      price: '20 000 ₽',
      tariff: 'Тестовое ведение в Яндексе на 14 дней (20 000 ₽, без возврата)',
      href: '/uslugi/yandex-direct/',
      moreLabel: 'Подробнее о тестовом ведении в Яндексе'
    },
    site: {
      lbl: 'Готовый сайт с нуля',
      val: 'Если сайта нет или старый не приносит звонков: сделаем удобный одностраничный сайт под телефон (152-ФЗ, Метрика, цели, домен). Оплата не возвращается - сайт остаётся у вас. Реклама на 14 дней отдельно - 20 000 ₽.',
      price: 'от 15 000 ₽',
      tariff: 'Готовый сайт с нуля (от 15 000 ₽, без рекламы, сайт остаётся у вас)',
      href: '/uslugi/saity-i-lendingi/',
      moreLabel: 'Подробнее о создании сайта с нуля'
    },
    avito_full: {
      lbl: 'Авито под ключ (до 10 услуг)',
      val: 'Ведём до 10 ваших услуг на Авито, дорабатываем сайт, оформляем Яндекс Услуги и Профи.ру и собираем все чаты в Битрикс24. 1 клиент на город.',
      price: '40\u00a0000\u00a0₽/мес',
      tariff: 'Авито под ключ (40 000 ₽/мес)',
      href: '/uslugi/avito-pod-klyuch/',
      moreLabel: 'Подробнее о пакете Авито под ключ (40 000 ₽/мес)'
    },
    direct_full: {
      lbl: 'Яндекс Директ под ключ (до 10 услуг)',
      val: 'Ведём до 10 ваших услуг в Яндекс Директе, дорабатываем страницы сайта, оформляем Яндекс Карты и собираем все заявки в Битрикс24. 1 клиент на город.',
      price: '40\u00a0000\u00a0₽/мес',
      tariff: 'Яндекс Директ под ключ (40 000 ₽/мес)',
      href: '/uslugi/yandex-pod-klyuch/',
      moreLabel: 'Подробнее о пакете Яндекс Директ под ключ (40 000 ₽/мес)'
    }
  };
  const heroPills = [...document.querySelectorAll('[data-hero-channel]')];
  const heroCalcLbl = document.getElementById('hero-calc-lbl');
  const heroCalcVal = document.getElementById('hero-calc-val');
  const heroCalcPrice = document.getElementById('hero-calc-price');
  const heroCalcMore = document.getElementById('hero-calc-more');
  if (heroPills.length && heroCalcLbl && heroCalcVal && heroCalcPrice) {
    const activePill = heroPills.find((p) => p.classList.contains('is-active'));
    if (activePill && heroCalcMore) {
      const initCfg = heroChannelMap[activePill.dataset.heroChannel];
      if (initCfg && initCfg.href) {
        heroCalcMore.setAttribute('href', initCfg.href);
        if (initCfg.moreLabel) heroCalcMore.setAttribute('aria-label', initCfg.moreLabel);
      }
    }
    heroPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const key = pill.dataset.heroChannel;
        const cfg = heroChannelMap[key];
        if (!cfg) return;
        heroPills.forEach((p) => {
          const active = p === pill;
          p.classList.toggle('is-active', active);
          p.setAttribute('aria-pressed', String(active));
        });
        heroCalcLbl.textContent = cfg.lbl;
        heroCalcVal.textContent = cfg.val;
        heroCalcPrice.textContent = cfg.price;
        if (heroCalcMore && cfg.href) {
          heroCalcMore.setAttribute('href', cfg.href);
          if (cfg.moreLabel) heroCalcMore.setAttribute('aria-label', cfg.moreLabel);
        }
        selectedTariff = cfg.tariff;
        updateDirectLinks();
      });
    });
  }

  // ==================== YANDEX METRIKA GOALS (115767053) ====================
  document.querySelectorAll('[data-contact]').forEach((el) => {
    el.addEventListener('click', () => {
      const kind = el.getAttribute('data-contact') || 'other';
      if (typeof window.ym === 'function') window.ym(115767053, 'reachGoal', 'click_' + kind);
    });
  });

  // ==================== MOBILE DRAWER ====================
  const toggleBtn = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('drawer-close');

  function setDrawer(open) {
    if (!drawer || !toggleBtn) return;
    drawer.classList.toggle('open', open);
    drawer.inert = !open;
    toggleBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (drawer) drawer.inert = true;
  if (toggleBtn) toggleBtn.addEventListener('click', () => setDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
  if (drawer) {
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) setDrawer(false);
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setDrawer(false));
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) {
      setDrawer(false);
    }
  });

  // ==================== DIRECT CONTACT LINKS & TARIFF PICKER ====================
  let selectedTariff = '';
  let quizExtra = '';

  function buildGreeting() {
    const niche = (document.body.dataset.pageContext || '').trim();
    const quizPart = quizExtra ? ` ${quizExtra}` : '';
    if (niche) {
      return `Здравствуйте! Хочу записаться на бесплатный аудит (0 ₽) и узнать прогноз заявок для моего бизнеса в направлении: "${niche}".${quizPart}`;
    }
    return `Здравствуйте! Хочу записаться на бесплатный аудит (0 ₽) и узнать прогноз заявок для моего бизнеса в направлении: ${quizPart ? quizPart.trim() : ''}`;
  }

  function updateDirectLinks() {
    const greeting = buildGreeting();
    const enc = encodeURIComponent(greeting);
    document.querySelectorAll('[data-greeting-preview]').forEach((el) => {
      el.textContent = greeting;
    });

    document.querySelectorAll('[data-contact="tg"]').forEach((el) => {
      el.href = CONTACTS.telegramUsername
        ? `https://t.me/${CONTACTS.telegramUsername.replace(/^@/, '')}?text=${enc}`
        : `https://t.me/share/url?url=${encodeURIComponent(location.href)}&text=${enc}`;
    });
    document.querySelectorAll('[data-contact="wa"]').forEach((el) => {
      el.href = CONTACTS.whatsappPhone
        ? `https://wa.me/${CONTACTS.whatsappPhone.replace(/\D/g, '')}?text=${enc}`
        : `https://api.whatsapp.com/send?text=${enc}`;
    });
    document.querySelectorAll('[data-contact="max"]').forEach((el) => {
      el.href = CONTACTS.maxUrl || 'https://max.ru/';
      if (!el.dataset.maxCopyBound) {
        el.dataset.maxCopyBound = '1';
        el.addEventListener('click', () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(buildGreeting()).catch(() => {});
          }
        });
      }
    });
    document.querySelectorAll('[data-contact="mail"]').forEach((el) => {
      const subj = encodeURIComponent('Запись на бесплатный аудит (0 ₽) — Антон и Вита');
      el.href = `mailto:${CONTACTS.email}?subject=${subj}&body=${enc}`;
    });
  }
  updateDirectLinks();

  document.querySelectorAll('[data-copy-greeting]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = buildGreeting();
      const status = btn.parentElement.querySelector('[data-copy-status]');
      try {
        await navigator.clipboard.writeText(text);
        if (status) status.textContent = 'Текст заявки скопирован — вставьте в удобный мессенджер.';
      } catch {
        if (status) status.textContent = 'Скопируйте текст заявки выше и отправьте нам.';
      }
    });
  });

  document.querySelectorAll('.tariff-card, .ed-tariff-tile').forEach((card) => {
    const btn = card.querySelector('.pick-btn');
    if (!btn || btn.tagName === 'A') return;
    btn.addEventListener('click', () => {
      selectedTariff = card.dataset.tariff || selectedTariff;
      document.querySelectorAll('.tariff-card, .ed-tariff-tile').forEach((c) => {
        const b = c.querySelector('button.pick-btn');
        if (!b) return;
        const on = c === card;
        c.classList.toggle('selected-row', on);
        b.textContent = on ? 'Выбрано ✓' : 'Выбрать';
      });
      document.querySelectorAll('.pl-row').forEach((r) => {
        r.classList.remove('is-selected');
        const rb = r.querySelector('.pl-pick-btn');
        if (rb) rb.textContent = 'Выбрать';
      });
      updateDirectLinks();
      const quizEl = document.getElementById('quiz');
      if (quizEl) quizEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ==================== STANDALONE PRICELIST FILTER & PICKER ====================
  document.querySelectorAll('[data-pl-root]').forEach((root) => {
    const filterBtns = root.querySelectorAll('.pl-filter-btn');
    const rows = root.querySelectorAll('.pl-table tbody tr[data-pl-group]');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.plFilter || 'all';
        filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        rows.forEach((row) => {
          row.hidden = val !== 'all' && row.dataset.plGroup !== val;
        });
      });
    });

    root.querySelectorAll('.pl-row').forEach((row) => {
      const btn = row.querySelector('.pl-pick-btn');
      if (!btn) return;
      btn.addEventListener('click', () => {
        selectedTariff = row.dataset.tariff || selectedTariff;
        document.querySelectorAll('.tariff-card, .ed-tariff-tile').forEach((c) => {
          const b = c.querySelector('button.pick-btn');
          if (!b) return;
          c.classList.remove('selected-row');
          b.textContent = 'Выбрать';
        });
        document.querySelectorAll('.pl-row').forEach((r) => {
          const on = r === row;
          r.classList.toggle('is-selected', on);
          const rb = r.querySelector('.pl-pick-btn');
          if (rb) rb.textContent = on ? 'Выбрано ✓' : 'Выбрать';
        });
        updateDirectLinks();
        const quizEl = document.getElementById('quiz');
        if (quizEl) quizEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  });

  // ==================== FILTERABLE GRIDS (CASES & NICHES) ====================
  document.querySelectorAll('[data-filter-group]').forEach((bar) => {
    const targetSelector = bar.dataset.filterGroup;
    const buttons = bar.querySelectorAll('[data-filter-val]');
    const countEl = bar.parentElement ? bar.parentElement.querySelector('[data-filter-count]') : null;

    function applyFilter(val) {
      let visible = 0;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filterVal === val)));
      document.querySelectorAll(targetSelector).forEach((item) => {
        const cats = (item.dataset.category || '').split(',');
        const show = val === 'all' || cats.includes(val);
        item.hidden = !show;
        if (show) visible += 1;
      });
      if (countEl) countEl.textContent = `Показано кейсов: ${visible}`;
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.filterVal;
        applyFilter(val);
        if (bar.dataset.filterHash === '1' && history.replaceState) {
          history.replaceState(null, '', val === 'all' ? location.pathname : `#${val}`);
        }
      });
    });

    if (bar.dataset.filterHash === '1' && location.hash) {
      const hashVal = location.hash.slice(1).trim();
      const matchBtn = [...buttons].find((b) => b.dataset.filterVal === hashVal);
      if (matchBtn) applyFilter(hashVal);
    }
  });

  // ==================== NICHE MINI-QUIZ (3 STEPS -> #quiz GREETING) ====================
  document.querySelectorAll('[data-niche-quiz]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const city = (form.querySelector('[name="city"]')?.value || '').trim();
      const focus = (form.querySelector('[name="focus"]')?.value || '').trim();
      const state = (form.querySelector('[name="state"]')?.value || '').trim();
      const parts = [];
      if (city) parts.push(`Город: ${city}`);
      if (focus) parts.push(`Фокус: ${focus}`);
      if (state) parts.push(`Сейчас: ${state}`);
      quizExtra = parts.length ? `Вводные: ${parts.join(', ')}.` : '';
      updateDirectLinks();
      const st = form.querySelector('[data-niche-quiz-status]');
      if (st) st.textContent = 'Готово — ваши ответы подставлены в текст заявки ниже.';
      if (typeof window.ym === 'function') window.ym(115767053, 'reachGoal', 'quiz_submit');
      const quizEl = document.getElementById('quiz');
      if (quizEl) quizEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ==================== MASTER NICHE DIRECTORY FILTER (/nishi/) ====================
  const nicheFilterRoot = document.querySelector('[data-niche-filter]');
  if (nicheFilterRoot) {
    const searchInput = nicheFilterRoot.querySelector('[data-niche-search]');
    const hubBtns = nicheFilterRoot.querySelectorAll('[data-hub-filter]');
    const countEl = nicheFilterRoot.querySelector('[data-niche-count]');
    const hubBlocks = document.querySelectorAll('.niche-hub-block');
    const emptyEl = document.querySelector('[data-niche-empty]');
    let activeHub = 'all';

    function applyNicheFilter() {
      const q = (searchInput?.value || '').trim().toLowerCase();
      let visibleLinks = 0;
      hubBlocks.forEach((block) => {
        const hubMatch = activeHub === 'all' || block.dataset.hub === activeHub;
        let blockVisible = 0;
        block.querySelectorAll('.niche-chip-link').forEach((link) => {
          const text = (link.dataset.search || link.textContent || '').toLowerCase();
          const show = hubMatch && (!q || text.includes(q));
          link.hidden = !show;
          if (show) {
            blockVisible += 1;
            visibleLinks += 1;
          }
        });
        block.hidden = !hubMatch || (q !== '' && blockVisible === 0);
      });
      if (countEl) countEl.textContent = `Показано направлений: ${visibleLinks}`;
      if (emptyEl) emptyEl.hidden = visibleLinks > 0;
    }

    hubBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeHub = btn.dataset.hubFilter || 'all';
        hubBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        applyNicheFilter();
      });
    });
    if (searchInput) searchInput.addEventListener('input', applyNicheFilter);
    applyNicheFilter();
  }

  // ==================== READING PROGRESS BAR + BACK TO TOP ====================
  const progressFill = document.querySelector('.ed-progress > i');
  const toTopBtn = document.getElementById('ed-totop');
  let rafScroll = 0;

  function syncScrollUi() {
    rafScroll = 0;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    if (progressFill) progressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (toTopBtn) toTopBtn.classList.toggle('is-on', window.scrollY > 420);
  }

  if (progressFill || toTopBtn) {
    window.addEventListener('scroll', () => {
      if (!rafScroll) rafScroll = requestAnimationFrame(syncScrollUi);
    }, { passive: true });
    window.addEventListener('resize', syncScrollUi, { passive: true });
    syncScrollUi();
  }

  if (toTopBtn) {
    toTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ==================== HEADER MEGA-MENU (HOVER OPEN, CLICK NAVIGATES) ====================
  const megaTriggers = [...document.querySelectorAll('[data-mega-trigger]')];
  const megaPanels = [...document.querySelectorAll('[data-mega-panel]')];
  const megaBackdrop = document.getElementById('ed-mega-backdrop');
  const plainNavLinks = [...document.querySelectorAll('.ed-nav-group > a:not([data-mega-trigger])')];
  let activeMega = null;
  let megaCloseTimer = null;

  function normalizeNavPath(pathname) {
    let p = (pathname || '/').replace(/\/index\.html$/i, '/');
    if (!p.startsWith('/')) p = '/' + p;
    if (!p.endsWith('/')) p += '/';
    return p;
  }

  function isTriggerCurrentPage(btn) {
    if (!btn) return false;
    const href = btn.getAttribute('href');
    if (!href) return false;
    try {
      const url = new URL(href, window.location.origin);
      return normalizeNavPath(url.pathname) === normalizeNavPath(window.location.pathname);
    } catch {
      return false;
    }
  }

  function cancelMegaClose() {
    if (megaCloseTimer) {
      window.clearTimeout(megaCloseTimer);
      megaCloseTimer = null;
    }
  }

  function closeMega() {
    cancelMegaClose();
    activeMega = null;
    megaTriggers.forEach((t) => t.setAttribute('aria-expanded', 'false'));
    megaPanels.forEach((p) => {
      p.classList.remove('is-open');
      p.setAttribute('aria-hidden', 'true');
    });
    if (megaBackdrop) megaBackdrop.classList.remove('is-open');
  }

  function scheduleMegaClose(delay = 180) {
    cancelMegaClose();
    megaCloseTimer = window.setTimeout(closeMega, delay);
  }

  function openMega(name) {
    cancelMegaClose();
    const trigger = megaTriggers.find((t) => t.dataset.megaTrigger === name);
    if (!trigger || isTriggerCurrentPage(trigger)) {
      closeMega();
      return;
    }
    if (activeMega === name) return;
    activeMega = name;
    megaTriggers.forEach((t) => t.setAttribute('aria-expanded', String(t.dataset.megaTrigger === name)));
    megaPanels.forEach((p) => {
      const on = p.dataset.megaPanel === name;
      p.classList.toggle('is-open', on);
      p.setAttribute('aria-hidden', String(!on));
    });
    if (megaBackdrop) megaBackdrop.classList.add('is-open');
  }

  megaTriggers.forEach((btn) => {
    if (isTriggerCurrentPage(btn)) {
      btn.addEventListener('mouseenter', () => {
        if (activeMega) closeMega();
      });
      return;
    }
    btn.addEventListener('mouseenter', () => {
      openMega(btn.dataset.megaTrigger);
    });
    btn.addEventListener('mouseleave', () => {
      scheduleMegaClose(180);
    });
    btn.addEventListener('click', () => {
      closeMega();
    });
  });

  megaPanels.forEach((panel) => {
    panel.addEventListener('mouseenter', () => {
      cancelMegaClose();
    });
    panel.addEventListener('mouseleave', () => {
      scheduleMegaClose(180);
    });
    panel.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        closeMega();
      });
    });
  });

  plainNavLinks.forEach((link) => {
    link.addEventListener('mouseenter', () => {
      if (activeMega) closeMega();
    });
  });

  if (megaBackdrop) megaBackdrop.addEventListener('click', closeMega);
  window.addEventListener('pageshow', closeMega);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeMega) closeMega();
  });
  document.addEventListener('click', (e) => {
    if (!activeMega) return;
    if (!e.target.closest('header.top') && !e.target.closest('.ed-mega-panel')) {
      closeMega();
    }
  });

  // ==================== SCROLL-REVEAL CASCADE ====================
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealSelectors = [
      '.ed-prob-card', '.ed-srv-photo', '.ed-srv-clean', '.ed-hub-tile',
      '.ed-process-row', '.ed-tariff-tile', '.ed-team-card', '.ed-mini-case',
      '.ed-steps-4 > li', '.pain-card', '.niche-sub-card', '.tariff-card',
      '.mp-card', '.case-v8', '.quiz-grid',
      '.fg-route-card', '.fg-shell-outer', '.fg-cases-plate'
    ].join(',');

    const revealEls = [...document.querySelectorAll(revealSelectors)];
    const parentCounters = new WeakMap();
    const vh = window.innerHeight || 800;

    revealEls.forEach((el) => {
      if (el.closest('details')) return; // never hide items inside collapsible <details>
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.92) return; // already visible above the fold
      const parent = el.parentElement || document.body;
      const idx = parentCounters.get(parent) || 0;
      parentCounters.set(parent, idx + 1);
      el.style.setProperty('--rv-i', String(Math.min(idx, 2)));
      el.classList.add('rv');
    });

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '180px 0px 180px 0px', threshold: 0.01 });

    document.querySelectorAll('.rv').forEach((el) => io.observe(el));
  }

  // ==================== STICKY TOC SCROLLSPY & AUTO-OPEN DETAILS ====================
  const tocLinks = [...document.querySelectorAll('.ed-toc-list a[href^="#"]')];
  if (tocLinks.length) {
    const targets = [];
    tocLinks.forEach((link) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) targets.push({ id, target, link });

      link.addEventListener('click', () => {
        if (!target) return;
        if (target.tagName === 'DETAILS') target.open = true;
        const parentDetails = target.closest('details');
        if (parentDetails) parentDetails.open = true;
        const mobToc = link.closest('details.ed-toc-mob');
        if (mobToc) mobToc.open = false;
      });
    });

    const uniqueIds = [...new Set(targets.map((t) => t.id))];
    let tocRaf = 0;
    const syncActiveToc = () => {
      tocRaf = 0;
      let currentId = uniqueIds[0] || '';
      const scrollMarker = window.scrollY + 150;
      for (const id of uniqueIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= scrollMarker) {
          currentId = id;
        }
      }
      tocLinks.forEach((a) => {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + currentId);
      });
    };

    window.addEventListener('scroll', () => {
      if (!tocRaf) tocRaf = requestAnimationFrame(syncActiveToc);
    }, { passive: true });
    syncActiveToc();
  }

  // ==================== 152-FZ COOKIE BAR ====================
  const cookieBar = document.getElementById('ed-cookie');
  const cookieBtn = document.getElementById('ed-cookie-ok');
  if (cookieBar && cookieBtn) {
    let accepted = false;
    try { accepted = localStorage.getItem('av_cookie_ok') === '1'; } catch {}
    if (!accepted) {
      setTimeout(() => cookieBar.classList.add('is-on'), 1100);
    }
    cookieBtn.addEventListener('click', () => {
      cookieBar.classList.remove('is-on');
      try { localStorage.setItem('av_cookie_ok', '1'); } catch {}
    });
  }

  // ==================== INTERACTIVE 3D TILT + SPECULAR SPOTLIGHT ====================
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHover && !reduceMotion) {
    const tiltSelectors = [
      '.hv3-ps-card', '.hv3-step-card', '.ed-hub-tile',
      '.hv3-imp-grid li', '.hero-price-card',
      '.ed-srv-clean', '.ed-tariff-tile', '.tariff-card',
      '.fg-route-card'
    ].join(',');

    document.querySelectorAll(tiltSelectors).forEach((card) => {
      card.classList.add('vol-tilt');
      if (
        card.matches('.hv3-step-accent, .hero-price-card, .ed-tariff-tile') ||
        card.closest('.ed-dark-band, .hv3-dark-drawer, .hv3-imp-box')
      ) {
        card.classList.add('vol-dark');
      }

      const maxTilt = 3.2;
      let cachedRect = null;
      let tiltRaf = 0;
      let lastX = 0;
      let lastY = 0;

      const applyTilt = () => {
        tiltRaf = 0;
        if (!cachedRect || !cachedRect.width || !cachedRect.height) return;
        const x = lastX - cachedRect.left;
        const y = lastY - cachedRect.top;
        const px = (x / cachedRect.width) - 0.5;
        const py = (y / cachedRect.height) - 0.5;
        card.style.setProperty('--mx', `${x.toFixed(1)}px`);
        card.style.setProperty('--my', `${y.toFixed(1)}px`);
        card.style.transform = `perspective(1000px) rotateX(${(-py * maxTilt * 2).toFixed(2)}deg) rotateY(${(px * maxTilt * 2).toFixed(2)}deg) translateY(-3px)`;
      };

      card.addEventListener('mouseenter', () => {
        cachedRect = card.getBoundingClientRect();
      }, { passive: true });

      card.addEventListener('mousemove', (e) => {
        if (!cachedRect) cachedRect = card.getBoundingClientRect();
        lastX = e.clientX;
        lastY = e.clientY;
        if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTilt);
      }, { passive: true });

      card.addEventListener('mouseleave', () => {
        if (tiltRaf) {
          cancelAnimationFrame(tiltRaf);
          tiltRaf = 0;
        }
        cachedRect = null;
        card.style.transform = '';
      });
    });
  }

  // ==================== CASE SHOWCASE LIGHTBOX ====================
  const lbTriggers = [...document.querySelectorAll('[data-lb-src]')];
  const lb = document.getElementById('cs-lightbox');
  if (lb && lbTriggers.length) {
    const lbImg = lb.querySelector('.cs-lb-img');
    const lbCap = lb.querySelector('.cs-lb-cap');
    const lbClose = lb.querySelector('.cs-lb-close');
    const lbPrev = lb.querySelector('.cs-lb-prev');
    const lbNext = lb.querySelector('.cs-lb-next');
    let lbIdx = 0;

    const showLb = (idx) => {
      lbIdx = (idx + lbTriggers.length) % lbTriggers.length;
      const el = lbTriggers[lbIdx];
      lbImg.src = el.dataset.lbSrc;
      lbImg.alt = el.dataset.lbCap || '';
      lbCap.textContent = el.dataset.lbCap || '';
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
    };
    const hideLb = () => {
      lb.hidden = true;
      document.body.style.overflow = '';
    };
    lbTriggers.forEach((el, i) => el.addEventListener('click', () => showLb(i)));
    if (lbClose) lbClose.addEventListener('click', hideLb);
    if (lbPrev) lbPrev.addEventListener('click', () => showLb(lbIdx - 1));
    if (lbNext) lbNext.addEventListener('click', () => showLb(lbIdx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) hideLb(); });
    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') hideLb();
      if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
      if (e.key === 'ArrowRight') showLb(lbIdx + 1);
    });
  }

  // ==================== LAZY EXTERNAL REVIEWS WIDGET LOADER ====================
  const aggMount = document.getElementById('reviews-aggregator-mount');
  if (aggMount && aggMount.dataset.widgetScript) {
    aggMount.hidden = false;
    aggMount.classList.remove('is-empty');
    let widgetLoaded = false;
    const loadWidgetScript = () => {
      if (widgetLoaded) return;
      widgetLoaded = true;
      const s = document.createElement('script');
      s.src = aggMount.dataset.widgetScript;
      s.async = true;
      aggMount.appendChild(s);
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((en) => en.isIntersecting)) {
          loadWidgetScript();
          io.disconnect();
        }
      }, { rootMargin: '250px' });
      io.observe(aggMount);
    } else {
      loadWidgetScript();
    }
  }
})();
