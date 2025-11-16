document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('card-types-container');

    fetch('data/cards.json')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            if (!container) {
                console.error('Erreur : Le conteneur pour les cartes est introuvable.');
                return;
            }

            container.innerHTML = ''; // Vider le message de chargement

            for (const category in data) {
                const categoryDiv = document.createElement('div');
                categoryDiv.classList.add('card-category');

                const categoryTitle = document.createElement('h3');
                categoryTitle.textContent = category;
                categoryDiv.appendChild(categoryTitle);

                data[category].forEach(card => {
                    const cardItem = document.createElement('div');
                    cardItem.classList.add('card-item');

                    let cardDetails = `<strong>${card.name}</strong>`;
                    if (card.description) {
                        cardDetails += `<p>${card.description}</p>`;
                    }
                    
                    let cardMeta = [];
                    if (card.uses) cardMeta.push(`Uses: ${card.uses}`);
                    if (card.power) cardMeta.push(`Power: ${card.power}`);
                    if (card.defense) cardMeta.push(`Defense: ${card.defense}`);
                    if (card.hp_cost) cardMeta.push(`Cost: ${card.hp_cost} HP`);

                    if(cardMeta.length > 0) {
                        cardDetails += `<p><small>${cardMeta.join(' | ')}</small></p>`;
                    }

                    cardItem.innerHTML = cardDetails;
                    categoryDiv.appendChild(cardItem);
                });

                container.appendChild(categoryDiv);
            }
        })
        .catch(error => {
            console.error('Erreur lors du chargement des données des cartes:', error);
            if (container) {
                container.innerHTML = '<p style="color: #ff6b6b;">Erreur lors du chargement des cartes. Veuillez réessayer plus tard.</p>';
            }
        });
});
