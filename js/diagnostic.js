/* =====================================================================
   POP HR — The 3-Minute People Ops Diagnostic
   Ungated on entry, value-first on exit: the score and tier show
   instantly; the email only unlocks the detailed breakdown.
   All scoring runs here in the browser. The email form is the only
   network call.
   ===================================================================== */
(function () {
  var cfg = window.POPHR_CONFIG || {};

  // Each answer: points 0/2/4. "pillars" says which pillar(s) it scores.
  var QUESTIONS = [
    {
      meta: 'Q1 · People', pillars: ['People'],
      text: 'How many of your people managers were promoted into the role in the last 18 months — and formally trained for it?',
      options: [
        ['Most were promoted recently; few or none were trained.', 0],
        ['A mix — some trained, most learning on the job.', 2],
        ['Most managers are experienced and supported.', 4]
      ]
    },
    {
      meta: 'Q2 · Operations', pillars: ['Operations'],
      text: "How confident are you that you're fully compliant across every state where you employ people?",
      options: [
        ["We're not sure how many states we're even triggering obligations in.", 0],
        ['We handle the obvious ones but I suspect gaps.', 2],
        ['We have it mapped and monitored.', 4]
      ]
    },
    {
      meta: 'Q3 · Processes', pillars: ['Processes'],
      text: "A new hire starts Monday. How long until they're genuinely productive?",
      options: [
        ['Weeks to months — inconsistent and manager-dependent.', 0],
        ['A couple of weeks, roughly repeatable.', 2],
        ['Days — we have a defined ramp.', 4]
      ]
    },
    {
      meta: 'Q4 · Operations', pillars: ['Operations'],
      text: 'When leadership asks "what\'s our real attrition and why," how fast can you answer with data?',
      options: [
        ['We\'d pull it together manually and still guess on the "why."', 0],
        ['We have the numbers but not the story behind them.', 2],
        ['We report on it proactively.', 4]
      ]
    },
    {
      meta: 'Q5 · People / Processes', pillars: ['People', 'Processes'],
      text: 'Do you have a clear leveling and compensation framework people understand?',
      options: [
        ['No — comp is negotiated case by case.', 0],
        ['Loosely defined, not consistently applied.', 2],
        ['Yes, documented and used in every decision.', 4]
      ]
    }
  ];

  var TIERS = [
    { max: 8,  name: 'Operating on borrowed time.',
      text: "You're scaling faster than your people infrastructure. The cracks are already costing you in attrition and manager burnout — you may just not have attributed the cost yet." },
    { max: 15, name: 'Functional, but fragile.',
      text: "You've built enough to survive at your current size, but the systems that got you here won't survive the next 100 hires." },
    { max: 20, name: 'Ahead of the curve.',
      text: 'Rare. Your foundation is strong; the opportunity now is optimization and staying ahead of the next inflection point.' }
  ];

  // Common personal email domains (soft check only)
  var FREE_DOMAINS = ['gmail.com','googlemail.com','yahoo.com','ymail.com','hotmail.com','outlook.com','live.com','msn.com',
    'icloud.com','me.com','mac.com','aol.com','proton.me','protonmail.com','gmx.com','yandex.com','mail.com','zoho.com'];

  var ICONS = { People: 'ic-people', Operations: 'ic-gear', Processes: 'ic-bars' };
  var root = document.getElementById('diag-root');
  var answers = [];
  var step = 0;

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  function clear() { while (root.firstChild) root.removeChild(root.firstChild); }

  function renderQuestion(focus) {
    clear();
    root.classList.add('is-active');
    var q = QUESTIONS[step];

    var progress = el('div', { class: 'diag-progress', 'aria-hidden': 'true' });
    QUESTIONS.forEach(function (_, i) { progress.appendChild(el('span', { class: i <= step ? 'done' : '' })); });

    var opts = el('div', { class: 'diag-options', role: 'group', 'aria-label': 'Answers' });
    q.options.forEach(function (o, i) {
      var b = el('button', { type: 'button', class: 'diag-option', 'aria-pressed': answers[step] === i ? 'true' : 'false', text: o[0] });
      b.addEventListener('click', function () {
        answers[step] = i;
        if (step < QUESTIONS.length - 1) { step++; renderQuestion(true); }
        else { renderResult(); }
      });
      opts.appendChild(b);
    });

    var back = el('button', { type: 'button', class: 'diag-back', text: '← Back' });
    if (step === 0) back.setAttribute('disabled', '');
    back.addEventListener('click', function () { if (step > 0) { step--; renderQuestion(true); } });

    root.appendChild(progress);
    root.appendChild(el('p', { class: 'diag-meta', text: q.meta + ' · ' + (step + 1) + ' of ' + QUESTIONS.length }));
    root.appendChild(el('div', { class: 'diag-q' }, [
      el('span', { class: 'diag-q-num', text: '0' + (step + 1) }),
      el('h3', { text: q.text, tabindex: '-1', id: 'diag-qtext' })
    ]));
    root.appendChild(opts);
    root.appendChild(el('div', { class: 'diag-nav' }, [back]));

    if (focus) document.getElementById('diag-qtext').focus({ preventScroll: true });
  }

  function compute() {
    var total = 0;
    var earned = { People: 0, Operations: 0, Processes: 0 };
    var possible = { People: 0, Operations: 0, Processes: 0 };
    QUESTIONS.forEach(function (q, i) {
      var pts = q.options[answers[i]][1];
      total += pts;
      var share = 1 / q.pillars.length; // Q5 splits evenly across two pillars
      q.pillars.forEach(function (p) { earned[p] += pts * share; possible[p] += 4 * share; });
    });
    var pct = {};
    Object.keys(earned).forEach(function (p) { pct[p] = earned[p] / possible[p]; });
    var vals = Object.keys(pct).map(function (p) { return pct[p]; });
    var hi = Math.max.apply(null, vals), lo = Math.min.apply(null, vals);
    var strongest = Object.keys(pct).filter(function (p) { return pct[p] === hi; });
    var weakest = Object.keys(pct).filter(function (p) { return pct[p] === lo; });
    var tier = TIERS.filter(function (t) { return total <= t.max; })[0];
    return { total: total, pct: pct, strongest: strongest, weakest: weakest, even: hi === lo, tier: tier };
  }

  function renderResult() {
    clear();
    var r = compute();
    var allEqual = r.even;

    root.appendChild(el('p', { class: 'diag-meta', text: 'Your result' }));
    root.appendChild(el('div', { class: 'diag-score' }, [
      el('span', { class: 'diag-score-num', text: String(r.total) }),
      el('span', { class: 'diag-score-of', text: '/ 20' })
    ]));
    var tierHeading = el('h3', { class: 'diag-tier', text: '“' + r.tier.name + '”', tabindex: '-1' });
    root.appendChild(tierHeading);
    root.appendChild(el('p', { class: 'diag-tier-text', text: r.tier.text }));

    // Segmented bars per pillar
    var bars = el('div', { class: 'pillar-bars' });
    ['People', 'Operations', 'Processes'].forEach(function (p) {
      var segs = Math.round(r.pct[p] * 4);
      var tag = allEqual ? '' : (r.strongest.indexOf(p) !== -1 ? 'Strongest' : (r.weakest.indexOf(p) !== -1 ? 'Weakest' : ''));
      var bar = el('div', { class: 'pbar' + (tag === 'Weakest' ? ' weak' : ''), role: 'img',
        'aria-label': p + ': ' + Math.round(r.pct[p] * 100) + ' percent' + (tag ? ', ' + tag.toLowerCase() + ' pillar' : '') });
      for (var i = 0; i < 4; i++) bar.appendChild(el('span', { class: i < segs ? 'on' : '' }));
      var nameSpan = el('span');
      var ic = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      ic.setAttribute('class', 'pic'); ic.setAttribute('aria-hidden', 'true');
      var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
      use.setAttribute('href', '#' + ICONS[p]); ic.appendChild(use);
      nameSpan.appendChild(ic); nameSpan.appendChild(document.createTextNode(p));
      var label = el('div', { class: 'pbar-label' }, [nameSpan, tag ? el('em', { text: tag }) : null]);
      bars.appendChild(el('div', null, [label, bar]));
    });
    root.appendChild(bars);

    // Email unlock (optional)
    var msg = el('p', { class: 'msg', role: 'status' });
    var input = el('input', { type: 'email', name: 'email', required: '', autocomplete: 'email',
      placeholder: 'Business email', 'aria-label': 'Business email' });
    var btn = el('button', { type: 'submit', text: 'Send my breakdown' });
    var form = el('form', { novalidate: '' }, [input, btn]);
    var warnedFor = null;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.textContent = 'Please enter a valid email address.'; input.focus(); return; }
      var domain = email.split('@')[1].toLowerCase();
      if (FREE_DOMAINS.indexOf(domain) !== -1 && warnedFor !== email) {
        warnedFor = email;
        msg.textContent = 'A work email helps us tailor the report to your company. Press send again to use this one anyway.';
        return;
      }
      if (!cfg.formEndpoint || cfg.formEndpoint.indexOf('YOUR-FORM-ID') !== -1) {
        msg.textContent = 'This form isn\'t connected yet. (Site owner: add your Formspree link in js/config.js.)';
        return;
      }
      btn.setAttribute('disabled', '');
      msg.textContent = 'Sending…';
      var payload = {
        email: email,
        score: r.total + ' / 20',
        tier: r.tier.name,
        strongest_pillar: allEqual ? 'Even' : r.strongest.join(' & '),
        weakest_pillar: allEqual ? 'Even' : r.weakest.join(' & '),
        people_pct: Math.round(r.pct.People * 100),
        operations_pct: Math.round(r.pct.Operations * 100),
        processes_pct: Math.round(r.pct.Processes * 100),
        hook: document.documentElement.getAttribute('data-hook') || 'organic',
        _subject: 'Diagnostic breakdown request — ' + r.total + '/20'
      };
      QUESTIONS.forEach(function (q, i) { payload['q' + (i + 1)] = q.options[answers[i]][0] + ' (' + q.options[answers[i]][1] + ' pts)'; });

      fetch(cfg.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) {
        if (!res.ok) throw new Error('bad status');
        form.remove();
        msg.textContent = 'Thanks — your breakdown is on its way.';
      }).catch(function () {
        btn.removeAttribute('disabled');
        msg.textContent = 'Something went wrong. Please try again in a moment.';
      });
    });

    var preview = el('figure', { class: 'unlock-preview' }, [
      el('img', { src: 'assets/report-preview.png' + (window.POPHR_V ? '?v=' + window.POPHR_V : ''), width: '594', height: '702', loading: 'lazy',
        alt: 'Sample of the two-page PDF breakdown report: score, tier, pillar-by-pillar analysis, three risks and first two moves.' }),
      el('figcaption', { text: 'Sample report' })
    ]);
    root.appendChild(el('div', { class: 'unlock' }, [
      el('div', { class: 'unlock-copy' }, [
        el('h4', { text: 'Want the full breakdown?' }),
        el('p', { text: 'Your score shows where you stand. The detailed report shows why — a pillar-by-pillar analysis of your specific answers, the three risks most likely to bite a company at your stage, and the first two moves we\'d make in your first 30 days. Sent as a short PDF, no call required.' }),
        form,
        msg,
        el('p', { class: 'fine', text: "We'll send one report. If it's useful and you want to talk, you'll know where to find us." })
      ]),
      preview
    ]));

    var again = el('button', { type: 'button', class: 'btn btn-ghost btn-sm diag-restart', text: 'Retake the diagnostic' });
    again.addEventListener('click', function () { answers = []; step = 0; renderQuestion(true); });
    root.appendChild(again);

    tierHeading.focus({ preventScroll: true });
  }

  window.POPHR_DIAGNOSTIC = {
    start: function (fromButton) {
      // Clicking a link elsewhere scrolls to the section; the button starts Q1.
      if (fromButton || !root.querySelector('.diag-option, .diag-score')) {
        answers = []; step = 0; renderQuestion(fromButton);
      }
    }
  };
})();
