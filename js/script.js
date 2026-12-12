// Search and category filters share the same update function.
const cards = Array.from(document.querySelectorAll('.element-card'));
const search = document.querySelector('#search');
const filters = document.querySelectorAll('[data-filter]');
const results = document.querySelector('#results');
let category = 'all';
function updateCards() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    cards.forEach(card => {
        const matches = card.textContent.toLowerCase().includes(query);
        const inCategory = category === 'all' || card.dataset.category === category;
        card.hidden = !(matches && inCategory);
        if (!card.hidden) count++;
    });
    results.textContent = count ? `Showing ${count} of ${cards.length} cards` : 'No matching cards. Try another search.';
}
search.addEventListener('input', updateCards);
filters.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    updateCards();
}));
// Copy the displayed code, not the escaped HTML source.
cards.forEach(card => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-code';
    button.textContent = 'Copy code';
    button.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(card.querySelector('code').textContent);
            button.textContent = 'Copied!';
        } catch {
            button.textContent = 'Select code to copy';
        }
        setTimeout(() => { button.textContent = 'Copy code'; }, 2000);
    });
    card.append(button);
});
// Remember the chosen theme when browser storage is available.
const theme = document.querySelector('#theme-toggle');
function applyTheme(light) {
    document.body.classList.toggle('light', light);
    theme.textContent = light ? 'Dark mode' : 'Light mode';
}
try { applyTheme(localStorage.getItem('devhub-theme') === 'light'); } catch { applyTheme(false); }
theme.addEventListener('click', () => {
    const light = !document.body.classList.contains('light');
    applyTheme(light);
    try { localStorage.setItem('devhub-theme', light ? 'light' : 'dark'); } catch { /* Theme still works for this page. */ }
});
updateCards();
