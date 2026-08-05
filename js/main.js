/* ============================================================
   main.js — loads content.json + layout.json and renders the site
   ============================================================ */

async function init() {  // returns a Promise (async fns always do)
  try {
    const [content, layout] = await Promise.all([
      fetch('content.json').then(r => r.json()),
      fetch('layout.json').then(r => r.json())
    ]);
    applyLayout(layout);
    renderMeta(content.meta);
    renderNav(content.nav);
    renderHero(content.hero);
    renderWhat(content.what);
    renderWhy(content.why);
    renderPricing(content.pricing);
    renderCoverage(content.coverage);
    renderHow(content.how);
    renderIndustries(content.industries);
    renderFaq(content.faq);
    renderContact(content.contact);
    renderCtaBanner(content.ctaBanner);
    renderFooter(content.footer);
  } catch (e) {
    console.error('Site failed to load:', e);
    document.body.innerHTML = '<p style="padding:2rem;font-family:sans-serif">Site could not load. Check the browser console for details.</p>';
  }
}

/* ── Layout ─────────────────────────────────────────────── */

function applyLayout(layout) {
  const root = document.documentElement;
  const c = layout.colors;
  const t = layout.typography;

  // Color custom properties
  root.style.setProperty('--color-primary',      c.primary);
  root.style.setProperty('--color-primary-dark', c.primaryDark);
  root.style.setProperty('--color-accent',       c.accent);
  root.style.setProperty('--color-accent-light', c.accentLight);
  root.style.setProperty('--color-bg-light',     c.bgLight);
  root.style.setProperty('--color-bg-mid',       c.bgMid);
  root.style.setProperty('--color-text',         c.text);
  root.style.setProperty('--color-text-muted',   c.textMuted);
  if (c.secondary) root.style.setProperty('--color-secondary', c.secondary);

  // Typography custom properties
  const levels = ['h1','h2','h3','body','subheading','eyebrow','nav','buttons'];
  levels.forEach(level => {
    const def = t[level];
    if (!def) return;
    const key = `--font-${level}`;
    if (def.family) root.style.setProperty(`${key}-family`, def.family);
    if (def.weight) root.style.setProperty(`${key}-weight`, def.weight);
    if (def.size)   root.style.setProperty(`${key}-size`,   def.size);
  });

  // Google Fonts
  if (t.googleFonts) {
    const link = Object.assign(document.createElement('link'), {
      rel: 'stylesheet',
      href: t.googleFonts
    });
    document.head.prepend(link);
  }

  // Section backgrounds and padding
  const s = layout.sections;
  const sectionMap = {
    hero:        'hero',
    what:        'what',
    why:         'why',
    pricing:     'pricing',
    coverage:    'coverage',
    how:         'how-it-works',
    industries:  'industries',
    faq:         'faq',
    contact:     'contact',
    ctaBanner:   'cta-banner',
    footer:      'site-footer'
  };

  for (const [key, id] of Object.entries(sectionMap)) {
    const el = document.getElementById(id);
    const def = s[key];
    if (!el || !def) continue;
    if (def.background) el.style.background = def.background;
    if (def.color)      el.style.color = def.color;
    if (def.top)    el.style.paddingTop    = def.top;
    if (def.bottom) el.style.paddingBottom = def.bottom;
  }
}

/* ── Meta ────────────────────────────────────────────────── */

function renderMeta(data) {
  document.title = data.title;
  setMeta('description', data.description);
}

function setMeta(name, content) {
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.name = name;
    document.head.appendChild(el);
  }
  el.content = content;
}

/* ── Nav ─────────────────────────────────────────────────── */

function renderNav(data) {
  const links = data.links.map(l =>
    `<a href="${l.href}">${l.label}</a>`
  ).join('');

  document.getElementById('site-header').innerHTML = `
    <nav class="container">
      <a href="#" class="nav-brand">
        <span class="nav-brand-name">${data.brand}</span>
        <span class="nav-brand-sub">${data.tagline}</span>
      </a>
      <div class="nav-links">
        ${links}
        <a href="${data.cta.href}" class="btn btn-primary">${data.cta.label}</a>
      </div>
    </nav>
  `;
}

/* ── Hero ────────────────────────────────────────────────── */

function renderHero(data) {
  const ctas = data.ctas.map(c =>
    `<a href="${c.href}" class="btn btn-${c.style}">${c.label}</a>`
  ).join('');

  const stats = data.stats.map((s, i) => {
    const divider = i < data.stats.length - 1 ? '<div class="hero-divider"></div>' : '';
    return `
      <div class="hero-stat">
        <span class="hero-stat-num">${s.num}</span>
        <span class="hero-stat-label">${s.label}</span>
      </div>
      ${divider}
    `;
  }).join('');

  document.getElementById('hero').innerHTML = `
    <div class="container">
      <span class="hero-eyebrow">${data.eyebrow}</span>
      <h1>${data.heading}</h1>
      <p class="hero-sub">${data.subheading}</p>
      <div class="hero-ctas">${ctas}</div>
      <div class="hero-stats">${stats}</div>
    </div>
  `;
}

/* ── What ────────────────────────────────────────────────── */

function renderWhat(data) {
  const paragraphs = data.paragraphs.map(p => `<p>${p}</p>`).join('');

  document.getElementById('what').innerHTML = `
    <div class="container">
      <div class="what-inner">
        <div class="what-text">
          <span class="section-label">${data.label}</span>
          <h2>${data.heading}</h2>
          ${paragraphs}
        </div>
        <div class="postcard-visual">
          <span class="postcard-label">9×12&quot; Postcard Layout (Example)</span>
          <div class="postcard-grid">
            <div class="pc-slot pc-slot-hero">Your Business Here</div>
            <div class="pc-slot pc-slot-a">HVAC</div>
            <div class="pc-slot pc-slot-b">Dental</div>
            <div class="pc-slot pc-slot-c">Landscaping</div>
            <div class="pc-slot pc-slot-d">Restaurant</div>
            <div class="pc-slot pc-slot-full">Roofing</div>
          </div>
          <p class="postcard-caption">Each advertiser is exclusive in their category — no competitors.</p>
        </div>
      </div>
    </div>
  `;
}

/* ── Why ─────────────────────────────────────────────────── */

function renderWhy(data) {
  const cards = data.cards.map(c => `
    <div class="why-card">
      <div class="why-icon">${c.icon}</div>
      <h3>${c.heading}</h3>
      <p>${c.body}</p>
    </div>
  `).join('');

  document.getElementById('why').innerHTML = `
    <div class="container">
      <div class="section-header center">
        <span class="section-label section-label--light">${data.label}</span>
        <h2>${data.heading}</h2>
        <p class="section-sub">${data.subheading}</p>
      </div>
      <div class="why-grid">${cards}</div>
    </div>
  `;
}

/* ── Pricing ─────────────────────────────────────────────── */

function renderPricing(data) {
  const cards = data.slots.map(slot => `
    <div class="price-card${slot.popular ? ' price-card--popular' : ''}">
      ${slot.popular ? '<span class="popular-badge">Most Popular</span>' : ''}
      <div class="price-name">${slot.name}</div>
      <div class="price-size">${slot.size}</div>
      <div class="price-amount">${slot.price}</div>
      <div class="price-per">per mailing</div>
    </div>
  `).join('');

  document.getElementById('pricing').innerHTML = `
    <div class="container">
      <div class="section-header center">
        <span class="section-label">${data.label}</span>
        <h2>${data.heading}</h2>
        <p class="section-sub">${data.subheading}</p>
      </div>
      <div class="price-grid">${cards}</div>
      <p class="pricing-note">${data.note}</p>
    </div>
  `;
}

/* ── Coverage ────────────────────────────────────────────── */

function renderCoverage(data) {
  const counties = data.counties.map(c => `
    <div class="county-card">
      <div class="county-icon">${c.icon}</div>
      <div class="county-name">${c.name}</div>
      <div class="county-detail">${c.detail}</div>
    </div>
  `).join('');

  document.getElementById('coverage').innerHTML = `
    <div class="container">
      <div class="section-header center">
        <span class="section-label">${data.label}</span>
        <h2>${data.heading}</h2>
        <p class="section-sub">${data.subheading}</p>
      </div>
      <div class="counties">${counties}</div>
    </div>
  `;
}

/* ── How It Works ────────────────────────────────────────── */

function renderHow(data) {
  const steps = data.steps.map((step, i) => `
    <div class="step">
      <div class="step-num">${i + 1}</div>
      <h3>${step.heading}</h3>
      <p>${step.body}</p>
    </div>
  `).join('');

  document.getElementById('how-it-works').innerHTML = `
    <div class="container">
      <div class="section-header center">
        <span class="section-label">${data.label}</span>
        <h2>${data.heading}</h2>
      </div>
      <div class="steps">${steps}</div>
    </div>
  `;
}

/* ── Industries ──────────────────────────────────────────── */

function renderIndustries(data) {
  const tags = data.tags.map(t => `<span class="tag">${t}</span>`).join('');

  document.getElementById('industries').innerHTML = `
    <div class="container">
      <div class="section-header center">
        <span class="section-label section-label--light">${data.label}</span>
        <h2>${data.heading}</h2>
        <p class="section-sub">${data.subheading}</p>
      </div>
      <div class="tags">${tags}</div>
    </div>
  `;
}

/* ── FAQ ─────────────────────────────────────────────────── */

function renderFaq(data) {
  const items = data.items.map(item => `
    <details>
      <summary>${item.q}<span class="faq-icon">+</span></summary>
      <p class="faq-answer">${item.a}</p>
    </details>
  `).join('');

  document.getElementById('faq').innerHTML = `
    <div class="container">
      <div class="section-header center">
        <span class="section-label">${data.label}</span>
        <h2>${data.heading}</h2>
      </div>
      <div class="faq-list">${items}</div>
    </div>
  `;
}

/* ── Contact ─────────────────────────────────────────────── */

function renderContact(data) {
  const fields = data.form.fields.map(f => {
    const input = f.type === 'textarea'
      ? `<textarea id="${f.id}" name="${f.id}" placeholder="${f.placeholder}"${f.required ? ' required' : ''}></textarea>`
      : `<input type="${f.type}" id="${f.id}" name="${f.id}" placeholder="${f.placeholder}"${f.required ? ' required' : ''} />`;
    return `
      <div class="form-group">
        <label for="${f.id}">${f.label}${f.required ? '' : ' <span style="font-weight:400;opacity:0.6">(optional)</span>'}</label>
        ${input}
      </div>
    `;
  }).join('');

  document.getElementById('contact').innerHTML = `
    <div class="container">
      <div class="contact-inner">
        <div class="contact-info">
          <span class="section-label">${data.label}</span>
          <h2>${data.heading}</h2>
          <p>${data.body}</p>
          <div class="contact-details">
            <div class="contact-detail">
              <div class="contact-detail-icon">📞</div>
              <div>
                <div class="contact-detail-label">Phone / Text</div>
                <a href="${data.phone.href}" class="contact-detail-value">${data.phone.display}</a>
              </div>
            </div>
            <div class="contact-detail">
              <div class="contact-detail-icon">✉️</div>
              <div>
                <div class="contact-detail-label">Email</div>
                <a href="${data.email.href}" class="contact-detail-value">${data.email.display}</a>
              </div>
            </div>
          </div>
        </div>
        <div class="contact-form">
          <h3>${data.form.heading}</h3>
          <form>
            ${fields}
            <div class="form-submit">
              <button type="submit" class="btn btn-primary">${data.form.submit}</button>
            </div>
            <p class="form-note">${data.form.note}</p>
          </form>
        </div>
      </div>
    </div>
  `;
}

/* ── CTA Banner ──────────────────────────────────────────── */

function renderCtaBanner(data) {
  document.getElementById('cta-banner').innerHTML = `
    <div class="container">
      <h2>${data.heading}</h2>
      <p>${data.body}</p>
      <a href="${data.cta.href}" class="btn btn-primary">${data.cta.label}</a>
    </div>
  `;
}

/* ── Footer ──────────────────────────────────────────────── */

function renderFooter(data) {
  const links = data.links.map(l => `<a href="${l.href}">${l.label}</a>`).join('');

  document.getElementById('site-footer').innerHTML = `
    <div class="container">
      <div class="footer-inner">
        <span class="footer-brand">${data.brand}</span>
        <div class="footer-links">${links}</div>
        <span class="footer-copy">${data.copyright}</span>
      </div>
    </div>
  `;
}

/* ── Contact form submission ─────────────────────────────── */

const WEB3FORMS_KEY = '510ed8ac-b1f7-46ae-ae54-0eac7a43821d';

async function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn  = form.querySelector('button[type="submit"]');

  btn.disabled    = true;
  btn.textContent = 'Sending…';

  const data = new FormData(form);
  data.append('access_key', WEB3FORMS_KEY);
  data.append('subject',    'New inquiry — Your Spotlight Postcard website');
  data.append('from_name',  'Your Spotlight Postcard Site');

  try {
    const res  = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
    const json = await res.json();
    if (json.success) {
      form.innerHTML = `
        <p class="form-success">
          Thanks — we'll be in touch within one business day!
        </p>`;
    } else {
      throw new Error(json.message);
    }
  } catch (err) {
    btn.disabled    = false;
    btn.textContent = 'Send My Message';
    let errEl = form.querySelector('.form-error');
    if (!errEl) {
      errEl = Object.assign(document.createElement('p'), { className: 'form-error' });
      form.appendChild(errEl);
    }
    errEl.textContent = 'Something went wrong. Please try again or call us directly.';
    console.error('Form error:', err);
  }
}

/* ── Run ─────────────────────────────────────────────────── */
init().then(() => {
  const form = document.querySelector('#contact form');
  if (form) form.addEventListener('submit', handleFormSubmit);
});
