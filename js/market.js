document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('market-grid');

    fetch('data/market.json')
        .then(response => response.json())
        .then(data => {
            if (!container) return;
            container.innerHTML = '';

            data.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.classList.add('market-item');
                itemDiv.innerHTML = `
                    <div>
                        <div class="item-image-container">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <h3 class="item-name">${item.name}</h3>
                        <p class="item-description">${item.description}</p>
                    </div>
                    <div>
                        <p class="item-price">${item.price.toLocaleString()} ${item.currency}</p>
                        <button class="button">Acheter</button>
                    </div>
                `;
                container.appendChild(itemDiv);
            });
        })
        .catch(error => {
            console.error('Error loading market data:', error);
            if (container) container.innerHTML = '<p style="color: #ff3b3b;">Le marché noir est actuellement fermé pour maintenance.</p>';
        });
});
