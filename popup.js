document.addEventListener('DOMContentLoaded', () => {
    // Theme Logic
    chrome.storage.local.get(['theme'], (result) => {
        let theme = result.theme;
        if (!theme) {
            theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }
        document.body.setAttribute('data-theme', theme);
    });

    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = document.body.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            document.body.setAttribute('data-theme', next);
            chrome.storage.local.set({ theme: next });
        });
    }
});
