document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('elements-grid');

    fetch('data/elements.json')
        .then(response => response.json())
        .then(data => {
            if (!container) return;
            container.innerHTML = '';

            data.forEach(element => {
                const card = document.createElement('div');
                card.classList.add('element-card');
                card.style.borderColor = element.color;
                card.style.boxShadow = `0 0 15px ${element.color}33`;

                card.innerHTML = `
                    <div class="icon">${element.icon}</div>
                    <h3 style="color: ${element.color}; text-shadow: 0 0 8px ${element.color}99;">${element.name}</h3>
                    <p>${element.description}</p>
                `;
                container.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Error loading elements data:', error);
            if (container) container.innerHTML = '<p>Erreur de chargement des essences.</p>';
        });
});
