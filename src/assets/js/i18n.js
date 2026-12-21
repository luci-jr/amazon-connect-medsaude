/* ==========================================================================
   Med+Saúde — Internacionalização PT-BR / EN (Home Completa + Dropdowns + LGPD)
   ========================================================================== */
(function () {
  'use strict';
  var KEY = 'medsaude_lang';

  var EN = {
    docTitle: 'Med+Saúde | Smart Medical Guide & Omnichannel Support',
    heroBadge: '<span class="region-dot"></span> Official Service in Curitiba (PR) &amp; Nationwide Network • Group 6 (Escola da Nuvem)',
    heroTitle: 'Find the right specialist with no lines in the <span class="text-highlight">Medical Guide</span>.',
    heroSubtitle: 'Locate cardiologists, orthopedists and clinics by specialty and location. Book your appointment in seconds by chatting with virtual assistant Iara via Chat or Voice (with instant ANS RN 623 protocol).',
    allSpecialties: 'All Specialties',
    allCities: 'All Cities',
    searchPlaceholder: 'Doctor name or neighborhood...',
    searchBtn: '<i class="fa-solid fa-search"></i> Search Guide',
    careBadge: '<i class="fa-solid fa-user-doctor"></i> Accredited Medical Team',
    careCaption: 'Care that connects',
    previewTitle: 'Intelligent Contact Center',
    previewSubtitle: 'Real-time service channel monitoring',
    pulseText: '<span class="pulse-dot"></span> 24/7 Operation',
    channels: [
      { h4: 'Online Chat (Amazon Lex)', p: 'Natural language understanding and real-time S3 search.', badge: 'Online' },
      { h4: 'Voice Channel (Agentic AI)', p: 'No rigid menus: natural speech understanding for seniors and urgencies.', badge: 'Available' },
      { h4: 'Amazon Q in Connect', p: 'Integrated knowledge base with coverage and waiting-period answers.', badge: 'Synced' },
      { h4: 'Human Handoff N1', p: 'Humanized escalation preserving full history on the agent screen.', badge: 'Short Queue' }
    ],
    navMap: {
      'Início': 'Home',
      'INÍCIO': 'HOME',
      'Guia Médico': 'Medical Guide',
      'GUIA MÉDICO': 'MEDICAL GUIDE',
      'Planos de Saúde': 'Health Plans',
      'PLANOS DE SAÚDE': 'HEALTH PLANS',
      'Sobre Nós': 'About Us',
      'SOBRE NÓS': 'ABOUT US',
      'Apresentação': 'Presentation',
      'APRESENTAÇÃO': 'PRESENTATION',
      'Entrar': 'Sign In',
      'ENTRAR': 'SIGN IN'
    },
    dropdowns: [
      { strong: 'Categories & Pricing', small: 'Basic, Regional and Premium' },
      { strong: 'Age Simulator', small: 'Monthly fee calculator' },
      { strong: 'Coverage Matrix', small: 'ANS list, waiting periods & ER' },
      { strong: 'Squad Group 6', small: 'Members and technical roles' },
      { strong: 'Escola da Nuvem', small: 'Pilot cohort and Connect journey' }
    ],
    omnichannel: {
      badge: 'Escola da Nuvem • Case 1',
      title: 'Omnichannel Solution with Artificial Intelligence',
      subtitle: 'Connecting beneficiaries to specialists through Lex Chatbot, Smart Telephony and Amazon Q in Connect.',
      cards: [
        { h3: 'Interactive Medical Guide', p: 'Search specialists by neighborhood, specialty and telemedicine with direct booking and no lines.', tag: 'Access Guide →' },
        { h3: 'Health Plans', p: 'Comparison table, reduced waiting periods and monthly fee simulator for Pará and Brazil.', tag: 'Simulate Plans →' },
        { h3: 'Group 6 Squad Members', p: 'Meet the Escola da Nuvem professionals responsible for developing and engineering the solution.', tag: 'Meet the Team →' }
      ]
    },
    lgpd: {
      badge: '<i class="fa-solid fa-shield-halved"></i> Data Governance',
      title: 'Data Processing & LGPD Governance',
      subtitle: 'The <strong>Group 6</strong> architecture was built under strict technical safeguards and <strong>LGPD (Brazil General Data Protection Law)</strong> compliance guidelines to protect sensitive health and medical records.',
      cards: [
        { h4: 'KMS Encryption & TLS 1.2+', p: 'Recordings and Medical Guide knowledge base in Amazon S3 encrypted at rest with <strong>AWS KMS (AES-256)</strong>. Voice, chat and API sessions use <strong>TLS 1.2+</strong> end to end.' },
        { h4: 'Sensitive Data Protection & Masking', p: 'Masking and anonymization of sensitive clinical information (symptoms, tax ID) inside Contact Flows, preventing plaintext exposure in <strong>Amazon CloudWatch</strong>.' },
        { h4: 'IAM Least Privilege & RBAC', p: 'Least-privilege policies in <strong>AWS IAM</strong>: strict separation of agent profiles (<code>AgenteN1</code> queue), Lex V2 bot and private S3 bucket read access.' },
        { h4: 'Auditing & Traceability', p: 'Event trail via <strong>AWS CloudTrail</strong> with controlled retention of Contact Trace Records (CTR) for technical audits and regulatory compliance.' }
      ],
      note: '<i class="fa-solid fa-file-shield text-primary"></i> Data Governance &amp; Privacy: Guidelines aligned with Brazil\'s LGPD.'
    }
  };

  var ptCache = null;

  function capture() {
    if (ptCache) return;
    var omniSec = document.querySelector('.arch-cards-grid')?.closest('section');
    var lgpdBox = document.getElementById('inicio-lgpd-compliance');
    ptCache = {
      docTitle: document.title,
      heroBadge: document.querySelector('.hero-region-pill')?.innerHTML,
      heroTitle: document.querySelector('.hero-title')?.innerHTML,
      heroSubtitle: document.querySelector('.hero-subtitle')?.textContent,
      allSpecialties: document.querySelector('#select-especialidade option[value="todas"]')?.textContent || 'Todas as Especialidades',
      allCities: document.querySelector('#select-cidade option[value="todas"]')?.textContent || 'Todas as Cidades',
      searchPlaceholder: document.getElementById('input-busca-geral')?.getAttribute('placeholder'),
      searchBtn: document.querySelector('.hero-search-box .btn-primary')?.innerHTML,
      careBadge: document.querySelector('.human-care-badge')?.innerHTML,
      careCaption: document.querySelector('.human-care-caption')?.textContent,
      previewTitle: document.querySelector('.preview-title')?.textContent,
      previewSubtitle: document.querySelector('.preview-subtitle')?.textContent,
      pulseText: document.querySelector('.pulse-indicator')?.innerHTML,
      channels: Array.from(document.querySelectorAll('.channel-status-item')).map(function (item) {
        return { h4: item.querySelector('h4')?.textContent, p: item.querySelector('p')?.textContent, badge: item.querySelector('.aws-badge-pill')?.textContent };
      }),
      dropdowns: Array.from(document.querySelectorAll('.nav-dropdown-menu li a')).map(function (a) {
        return { strong: a.querySelector('strong')?.textContent, small: a.querySelector('small')?.textContent };
      }),
      omnichannel: omniSec ? {
        badge: omniSec.querySelector('.section-header .tag-badge')?.innerHTML,
        title: omniSec.querySelector('.section-header h2')?.textContent,
        subtitle: omniSec.querySelector('.section-header p')?.textContent,
        cards: Array.from(omniSec.querySelectorAll('.arch-card')).map(function (c) {
          return { h3: c.querySelector('h3')?.textContent, p: c.querySelector('p')?.textContent, tag: c.querySelector('.arch-card-tag')?.textContent };
        })
      } : null,
      lgpd: lgpdBox ? {
        badge: lgpdBox.querySelector('.section-header .tag-badge')?.innerHTML,
        title: lgpdBox.querySelector('.section-header h2')?.textContent,
        subtitle: lgpdBox.querySelector('.section-header p')?.innerHTML,
        cards: Array.from(lgpdBox.querySelectorAll('h4')).map(function (h4) {
          return { h4: h4.textContent, p: h4.parentElement?.querySelector('p')?.innerHTML };
        }),
        note: lgpdBox.querySelector('div:last-child span')?.innerHTML
      } : null
    };
  }

  function syncSelects() {
    var isEn = localStorage.getItem(KEY) === 'en';
    var e = document.querySelector('#select-especialidade option[value="todas"]');
    var c = document.querySelector('#select-cidade option[value="todas"]');
    if (e) e.textContent = isEn ? EN.allSpecialties : (ptCache?.allSpecialties || 'Todas as Especialidades');
    if (c) c.textContent = isEn ? EN.allCities : (ptCache?.allCities || 'Todas as Cidades');
  }

  function apply(lang) {
    capture();
    var safe = lang === 'en' ? 'en' : 'pt';
    var isEn = safe === 'en';
    localStorage.setItem(KEY, safe);
    document.documentElement.lang = isEn ? 'en' : 'pt-BR';
    document.title = isEn ? EN.docTitle : ptCache.docTitle;

    var setHtml = function (el, val) { if (el && val != null) el.innerHTML = val; };
    var setText = function (el, val) { if (el && val != null) el.textContent = val; };

    setHtml(document.querySelector('.hero-region-pill'), isEn ? EN.heroBadge : ptCache.heroBadge);
    setHtml(document.querySelector('.hero-title'), isEn ? EN.heroTitle : ptCache.heroTitle);
    setText(document.querySelector('.hero-subtitle'), isEn ? EN.heroSubtitle : ptCache.heroSubtitle);
    syncSelects();

    var input = document.getElementById('input-busca-geral');
    if (input) input.setAttribute('placeholder', isEn ? EN.searchPlaceholder : ptCache.searchPlaceholder);

    setHtml(document.querySelector('.hero-search-box .btn-primary'), isEn ? EN.searchBtn : ptCache.searchBtn);
    setHtml(document.querySelector('.human-care-badge'), isEn ? EN.careBadge : ptCache.careBadge);
    setText(document.querySelector('.human-care-caption'), isEn ? EN.careCaption : ptCache.careCaption);
    setText(document.querySelector('.preview-title'), isEn ? EN.previewTitle : ptCache.previewTitle);
    setText(document.querySelector('.preview-subtitle'), isEn ? EN.previewSubtitle : ptCache.previewSubtitle);
    setHtml(document.querySelector('.pulse-indicator'), isEn ? EN.pulseText : ptCache.pulseText);

    document.querySelectorAll('.channel-status-item').forEach(function (item, idx) {
      var data = isEn ? EN.channels[idx] : ptCache.channels[idx];
      if (!data) return;
      setText(item.querySelector('h4'), data.h4);
      setText(item.querySelector('p'), data.p);
      setText(item.querySelector('.aws-badge-pill'), data.badge);
    });

    document.querySelectorAll('.nav-dropdown-menu li a').forEach(function (a, idx) {
      var data = isEn ? EN.dropdowns[idx] : ptCache.dropdowns[idx];
      if (!data) return;
      setText(a.querySelector('strong'), data.strong);
      setText(a.querySelector('small'), data.small);
    });

    var omniSec = document.querySelector('.arch-cards-grid')?.closest('section');
    if (omniSec && ptCache.omnichannel) {
      var od = isEn ? EN.omnichannel : ptCache.omnichannel;
      setHtml(omniSec.querySelector('.section-header .tag-badge'), od.badge);
      setText(omniSec.querySelector('.section-header h2'), od.title);
      setText(omniSec.querySelector('.section-header p'), od.subtitle);
      omniSec.querySelectorAll('.arch-card').forEach(function (c, i) {
        var cd = od.cards[i];
        if (!cd) return;
        setText(c.querySelector('h3'), cd.h3);
        setText(c.querySelector('p'), cd.p);
        setText(c.querySelector('.arch-card-tag'), cd.tag);
      });
    }

    var lgpdBox = document.getElementById('inicio-lgpd-compliance');
    if (lgpdBox && ptCache.lgpd) {
      var ld = isEn ? EN.lgpd : ptCache.lgpd;
      setHtml(lgpdBox.querySelector('.section-header .tag-badge'), ld.badge);
      setText(lgpdBox.querySelector('.section-header h2'), ld.title);
      setHtml(lgpdBox.querySelector('.section-header p'), ld.subtitle);
      lgpdBox.querySelectorAll('h4').forEach(function (h4, i) {
        var lc = ld.cards[i];
        if (!lc) return;
        setText(h4, lc.h4);
        setHtml(h4.parentElement?.querySelector('p'), lc.p);
      });
      setHtml(lgpdBox.querySelector('div:last-child span'), ld.note);
    }

    document.querySelectorAll('nav a, nav button, .nav-link, .btn-pill-outline').forEach(function (el) {
      if (el.closest('#medsaude-lang-toggle')) return;
      var textNodes = Array.from(el.childNodes).filter(function (n) { return n.nodeType === 3 && n.textContent.trim(); });
      textNodes.forEach(function (n) {
        if (!n._origPt) n._origPt = n.textContent;
        var norm = n._origPt.replace(/\s+/g, ' ').trim();
        if (isEn && EN.navMap[norm]) n.textContent = EN.navMap[norm];
        else if (!isEn) n.textContent = n._origPt;
      });
    });

    document.querySelectorAll('#medsaude-lang-toggle button').forEach(function (btn) {
      var active = btn.dataset.lang === safe;
      btn.classList.toggle('active', active);
      btn.style.background = active ? '#0284c7' : 'transparent';
      btn.style.color = active ? '#ffffff' : '';
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function init() {
    capture();
    ['#select-especialidade', '#select-cidade'].forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el && window.MutationObserver) {
        new MutationObserver(syncSelects).observe(el, { childList: true });
      }
    });
    var initial = localStorage.getItem(KEY) === 'en' ? 'en' : 'pt';
    apply(initial);
    setTimeout(syncSelects, 500);
    window.addEventListener('load', syncSelects);
  }

  window.MedSaudeI18n = { apply: apply };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
