/* Mobile menu, shared by the home page and the articles */
(() => {
    const btn = document.getElementById('menu-btn');
    const links = document.getElementById('nav-links');
    if (!btn || !links) return;
    const set = (open) => {
        links.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', () => set(!links.classList.contains('open')));
    links.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
    document.addEventListener('click', (e) => { if (!e.target.closest('.nav')) set(false); });
})();
