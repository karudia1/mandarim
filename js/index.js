
// Torna o card polifonicos.html visível e ajusta a contagem exata
(function ensureAllCardsVisible() {
    const poli = document.querySelector('a[href="polifonicos.html"]');
    if (poli) poli.style.display = '';
})();

let activeTopic = 'all';

function selectTopic(topic, btn) {
    activeTopic = topic;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    filterModules();
}

function filterModules() {
    const query = document.getElementById('searchInput').value.trim().toLowerCase();
    let totalVisibleCards = 0;

    document.querySelectorAll('.topic-section').forEach(section => {
        const sectionTopic = section.getAttribute('data-topic');
        const matchesTopic = (activeTopic === 'all' || sectionTopic === activeTopic);

        if (!matchesTopic) {
            section.classList.add('hidden');
            return;
        }

        let visibleInSection = 0;
        section.querySelectorAll('.module-card').forEach(card => {
            const text = card.textContent.toLowerCase();
            const href = (card.getAttribute('href') || '').toLowerCase();
            const matchesQuery = !query || text.includes(query) || href.includes(query);

            card.classList.toggle('hidden', !matchesQuery);
            if (matchesQuery) {
                visibleInSection++;
                totalVisibleCards++;
            }
        });

        section.classList.toggle('hidden', visibleInSection === 0);
    });

    document.getElementById('emptyState').style.display = totalVisibleCards === 0 ? 'block' : 'none';
}