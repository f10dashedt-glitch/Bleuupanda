// Light/dark theme toggle. The <head> script sets the theme before paint; this keeps the button in sync.
(function () {
    const root = document.documentElement;
    const btn = document.querySelector('#theme-toggle');
    if (!btn) return;
    const sync = () => {
        const dark = root.dataset.theme === 'dark';
        btn.setAttribute('aria-pressed', String(dark));
        btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    };
    btn.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('bleuupanda.theme', root.dataset.theme); } catch (e) { /* storage blocked: theme lasts for this visit */ }
        sync();
    });
    sync();
})();
