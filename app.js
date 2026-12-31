/* ============================================================
   Static / Agentic mode toggle
   ============================================================ */
const STORAGE_KEY = 'rk-portfolio-mode';
function setMode(mode) {
    if (mode !== 'static' && mode !== 'agentic') mode = 'static';
    document.body.classList.remove('mode-static', 'mode-agentic');
    document.body.classList.add('mode-' + mode);
    document.querySelectorAll('.mode-toggle button').forEach(b => {
        const active = b.dataset.mode === mode;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    try { localStorage.setItem(STORAGE_KEY, mode); } catch (e) {}
    if (mode === 'agentic') {
        setTimeout(() => document.getElementById('chat')?.scrollIntoView({behavior: 'smooth', block: 'start'}), 80);
    }
}

/* ============================================================
   Chat — preset prompts and canned responses
   ============================================================ */
const PROMPTS = [
    {
        id: 'about',
        label: 'About Rajesh',
        hint: 'Quick intro',
        icon: 'user',
        keywords: ['about', 'who', 'bio', 'intro', 'rajesh', 'tell me about you']
    },
    {
        id: 'experience',
        label: 'Experience',
        hint: '15+ years, four companies',
        icon: 'briefcase',
        keywords: ['experience', 'career', 'work history', 'job', 'role', 'employer']
    },
    {
        id: 'skills',
        label: 'Skills & Tools',
        hint: 'Stack and craft',
        icon: 'sliders',
        keywords: ['skill', 'tool', 'stack', 'tech', 'craft']
    },
    {
        id: 'prototypes',
        label: 'Featured Prototypes',
        hint: 'Open the 5 demos',
        icon: 'layers',
        keywords: ['proto', 'demo', 'project', 'work sample', 'show']
    },
    {
        id: 'resume',
        label: 'Résumé / Download CV',
        hint: 'Get the PDF',
        icon: 'file',
        keywords: ['resume', 'cv', 'pdf', 'download']
    },
    {
        id: 'contact',
        label: 'Contact',
        hint: 'Email, phone, LinkedIn',
        icon: 'mail',
        keywords: ['contact', 'email', 'phone', 'reach', 'hire', 'connect']
    },
    {
        id: 'education',
        label: 'Education & Certifications',
        hint: 'Degrees and credentials',
        icon: 'edit',
        keywords: ['education', 'degree', 'certif', 'mba', 'university', 'study']
    },
    {
        id: 'articles',
        label: 'Articles',
        hint: 'Product, AI and marketing',
        icon: 'edit',
        keywords: ['article', 'blog', 'writing', 'post', 'thought', 'marketing']
    },
    {
        id: 'project-walkthrough',
        label: 'Walk me through a project',
        hint: 'Deep PM story',
        icon: 'play',
        keywords: ['walkthrough', 'walk through', 'deep dive', 'case study', 'story']
    }
];

const ICONS = {
    user:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    sliders:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
    layers:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    file:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    mail:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    edit:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>',
    play:      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
    arrow:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
};

/* ============================================================
   Canned responses — each returns HTML for the bot bubble
   ============================================================ */
const RESPONSES = {
    about: () => `
        <p>Hi — I'm <strong>Rajesh Kumar Kandasamy</strong>, a Product Manager with <strong>15+ years</strong> of experience.</p>
        <p>I'm currently at <strong>Exterro</strong> (Nov 2021 onwards), leading eDiscovery Software modules and driving AI/ML features into the Modern eDiscovery Platform — automating data classification and predictive coding.</p>
        <p>My background spans SaaS, BI, IoT, eCommerce, EdTech, HealthTech and LegalTech — I'm based in Tamil Nadu, India and work globally.</p>
        <p class="mt-3"><strong>What I care about:</strong> bridging business needs and technological innovation; data-driven product decisions; turning complex compliance and risk problems into clean product experiences.</p>
    `,

    experience: () => `
        <p><strong>Four companies, 15+ years, one craft.</strong></p>
        <a class="bubble-card" href="#experience" data-set-mode="static">
            <p class="t">Product Manager — Exterro</p>
            <p class="s">Nov 2021 — Present · eDiscovery, Legal Governance, GRC, AI/ML, SaaS re-architecture</p>
        </a>
        <a class="bubble-card" href="#experience" data-set-mode="static">
            <p class="t">Business Solutions Consultant — Blazing Coders</p>
            <p class="s">Apr 2021 — Oct 2021 · ERP delivery, client relations, sprint coordination</p>
        </a>
        <a class="bubble-card" href="#experience" data-set-mode="static">
            <p class="t">Assistant Manager — C.R.I. Pumps</p>
            <p class="s">Apr 2015 — Mar 2021 · Mobile app / IoT projects, business reporting, digital transformation</p>
        </a>
        <a class="bubble-card" href="#experience" data-set-mode="static">
            <p class="t">Business Development Manager — J-Technologies</p>
            <p class="s">Jun 2011 — Mar 2015 · GPS / ERP product lifecycle, stakeholder management</p>
        </a>
    `,

    skills: () => `
        <p><strong>Core craft:</strong> Product Management, Roadmapping, GTM strategy, cross-functional leadership.</p>
        <p><strong>Analytics:</strong> MixPanel, Heap, Pendo.</p>
        <p><strong>Tools:</strong> Jira, Confluence, Notion, Figma, Miro, Lucidchart, Postman.</p>
        <p><strong>Domain specialisms:</strong> eDiscovery / LegalTech, SaaS re-architecture, AI / ML product strategy.</p>
    `,

    prototypes: () => `
        <p>Four live demos — click any to open in a new page.</p>
        <div class="bubble-grid">
            <a class="bubble-card" href="OneStopShop.html"><p class="t">One Stop Shop</p><p class="s">Mobile · unified commerce</p></a>
            <a class="bubble-card" href="SubscriptionApp.html"><p class="t">Subscription Manager Pro</p><p class="s">Mobile · recurring-spend tracker</p></a>
            <a class="bubble-card" href="SOSAPP.html"><p class="t">Social Score</p><p class="s">Dashboard · AI risk</p></a>
            <a class="bubble-card" href="DataVisual.html"><p class="t">Data Visualization</p><p class="s">Dashboard · BI / CSV</p></a>
        </div>
    `,

    resume: () => `
        <p>You can download the latest résumé as a PDF.</p>
        <a class="bubble-card" href="resume.pdf" target="_blank" rel="noopener noreferrer">
            <p class="t">📄 K Rajesh Kumar — Product Manager — Résumé</p>
            <p class="s">PDF · opens in new tab</p>
        </a>
    `,

    contact: () => `
        <p>Reach me on any of these — email is fastest.</p>
        <a class="bubble-card" href="mailto:rajeshr2r@gmail.com"><p class="t">✉️ rajeshr2r@gmail.com</p><p class="s">Email — best for new conversations</p></a>
        <a class="bubble-card" href="tel:+919952156121"><p class="t">📞 +91 9952156121</p><p class="s">Phone — IST business hours</p></a>
        <a class="bubble-card" href="https://www.linkedin.com/in/rajeshr2r" target="_blank" rel="noopener noreferrer"><p class="t">🔗 linkedin.com/in/rajeshr2r</p><p class="s">LinkedIn — for context &amp; warm intros</p></a>
    `,

    education: () => `
        <p><strong>Education:</strong> MBA (2011) and Bachelor of Computer Technology (2009), Anna University, India.</p>
        <p><strong>Certifications:</strong> IBM Enterprise Design Thinking Practitioner; Product Discovery and Product Analytics from Product School; Google Cybersecurity Professional; Google Digital Garage Digital Marketing; Figma to Lottie.</p>
    `,

    articles: () => `
        <p>Notes on product management, AI products, marketing and SaaS platforms.</p>
        <a class="bubble-card" href="articles/before-you-add-ai.html"><p class="t">Five questions to ask before you add AI to a product</p><p class="s">AI Product Management · 4 min</p></a>
        <a class="bubble-card" href="articles/ai-evaluation-plan.html"><p class="t">How to write an evaluation plan for an AI feature</p><p class="s">AI Product Management · 5 min</p></a>
        <a class="bubble-card" href="articles/prioritisation-under-uncertainty.html"><p class="t">Your priority score is a guess, so test how fragile it is</p><p class="s">Product Management · 3 min</p></a>
        <a class="bubble-card" href="articles/positioning-before-promotion.html"><p class="t">Positioning before promotion, a one-page plan for B2B launches</p><p class="s">Marketing · 4 min</p></a>
        <a class="bubble-card" href="articles/low-code-in-enterprise-products.html"><p class="t">Low-code in enterprise products, where it helps and where it hurts</p><p class="s">SaaS &amp; Platform · 4 min</p></a>
    `,

    'project-walkthrough': () => `
        <p><strong>Case study: AI-driven Predictive Coding in eDiscovery at Exterro.</strong></p>
        <p><strong>Problem.</strong> Legal review teams were drowning in terabytes of unstructured data per matter. Manual coding ran 6–8 weeks; cost per case ballooned and reviewer fatigue introduced inconsistency.</p>
        <p><strong>Hypothesis.</strong> A trained classifier — bootstrapped from a small reviewer sample (~2–5%) — could rank the remaining corpus by likely relevance. Reviewers prioritise the top of the queue; the long tail can be sampled and de-prioritised with defensible statistics.</p>
        <p><strong>What I owned as PM.</strong> Defined success metrics (recall @ 90% with &lt;15% manual review), aligned legal counsel + data science + engineering, drove the UX for confidence scoring, and led the rollout sequencing into the Modern eDiscovery Platform.</p>
        <p><strong>Outcome (directional).</strong> Cycle time dropped meaningfully; reviewer hours reallocated to substantive analysis; cost per matter trended down. The compliance argument — "documented, statistically defensible" — was the key to legal-team adoption.</p>
        <p><strong>Lesson.</strong> In LegalTech, the model accuracy is necessary but not sufficient. The product wins when the workflow gives the lawyer a defensible audit trail.</p>
    `,

    'free-text': (q) => `
        <p>I don't have live answers yet — but here's what I can show you right now:</p>
        <p class="muted" style="font-size: 12px;">You asked: <em>"${escapeHtml(q)}"</em></p>
        <p class="mt-2">Try one of the suggestions below, or reach me directly:</p>
        <a class="bubble-card" href="mailto:rajeshr2r@gmail.com?subject=From%20your%20portfolio&body=${encodeURIComponent('Hi Rajesh,\n\nFound you via your portfolio. I had a question:\n\n' + q + '\n\n— ')}">
            <p class="t">✉️ Email me this question</p>
            <p class="s">Pre-fills the subject &amp; your question</p>
        </a>
    `
};

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

/* ============================================================
   Chat rendering
   ============================================================ */
const stream = () => document.getElementById('chat-stream');
const input  = () => document.getElementById('chat-input');

function scrollToBottom() {
    const s = stream();
    if (s) requestAnimationFrame(() => s.scrollTop = s.scrollHeight);
}

function appendBot(html, withSuggestions = false) {
    const s = stream(); if (!s) return;
    const wrap = document.createElement('div');
    wrap.className = 'msg bot';
    wrap.innerHTML = `<div class="msg-avatar">RK</div><div class="bubble">${html}${withSuggestions ? renderSuggestions() : ''}</div>`;
    s.appendChild(wrap);
    scrollToBottom();
}

function appendUser(text) {
    const s = stream(); if (!s) return;
    const wrap = document.createElement('div');
    wrap.className = 'msg user';
    wrap.innerHTML = `<div class="msg-avatar">You</div><div class="bubble">${escapeHtml(text)}</div>`;
    s.appendChild(wrap);
    scrollToBottom();
}

function appendTyping() {
    const s = stream(); if (!s) return null;
    const wrap = document.createElement('div');
    wrap.className = 'msg bot';
    wrap.innerHTML = `<div class="msg-avatar">RK</div><div class="bubble"><span class="typing"><span></span><span></span><span></span></span></div>`;
    s.appendChild(wrap);
    scrollToBottom();
    return wrap;
}

function renderSuggestions() {
    return `<div class="chat-suggestions">` +
        PROMPTS.slice(0, 4).map(p => `<button class="suggestion" data-prompt="${p.id}">${p.label}</button>`).join('') +
        `</div>`;
}

function renderPromptGrid() {
    return `
        <p>Hi — I'm <strong>Rajesh's portfolio assistant</strong>. Pick a prompt, or type a question in the box below.</p>
        <div class="chat-prompt-grid">
            ${PROMPTS.map(p => `
                <button class="chat-prompt-tile" data-prompt="${p.id}">
                    <span class="icon">${ICONS[p.icon] || ICONS.arrow}</span>
                    <span class="text-block">
                        <span class="label">${p.label}</span>
                        <span class="hint">${p.hint}</span>
                    </span>
                </button>
            `).join('')}
        </div>
    `;
}

function handlePrompt(id) {
    const p = PROMPTS.find(x => x.id === id);
    if (!p) return;
    appendUser(p.label);
    const t = appendTyping();
    setTimeout(() => {
        t?.remove();
        const fn = RESPONSES[id];
        appendBot(fn ? fn() : '<p>Not yet available.</p>');
    }, 380);
}

function matchPrompt(text) {
    const t = text.toLowerCase();
    for (const p of PROMPTS) {
        for (const k of p.keywords) {
            if (t.includes(k)) return p.id;
        }
    }
    return null;
}

function handleFreeText() {
    const el = input();
    const v = el.value.trim();
    if (!v) return;
    el.value = '';
    appendUser(v);
    const matched = matchPrompt(v);
    const t = appendTyping();
    setTimeout(() => {
        t?.remove();
        if (matched && RESPONSES[matched]) {
            appendBot(RESPONSES[matched]());
        } else {
            appendBot(RESPONSES['free-text'](v));
            setTimeout(() => appendBot('You can also try one of these →', true), 250);
        }
    }, 420);
}

function resetChat() {
    const s = stream(); if (!s) return;
    s.innerHTML = '';
    appendBot(renderPromptGrid());
}

/* ============================================================
   Init
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    // Restore mode
    let saved = 'static';
    try { saved = localStorage.getItem(STORAGE_KEY) || 'static'; } catch (e) {}
    setMode(saved);

    // Wire mode toggles
    document.querySelectorAll('.mode-toggle button').forEach(b => {
        b.addEventListener('click', () => setMode(b.dataset.mode));
    });

    // Buttons and links that switch mode or run a prompt (no inline handlers, so the CSP can stay strict)
    document.addEventListener('click', (e) => {
        const m = e.target.closest('[data-set-mode]');
        if (m) setMode(m.dataset.setMode);
        const p = e.target.closest('[data-prompt]');
        if (p) handlePrompt(p.dataset.prompt);
    });
    document.getElementById('chat-clear')?.addEventListener('click', resetChat);

    // Initialize chat
    resetChat();

    // Free-text input
    const sendBtn = document.getElementById('chat-send');
    sendBtn?.addEventListener('click', handleFreeText);
    input()?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleFreeText(); }
    });
});
