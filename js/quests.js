document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('quest-list-container');

    fetch('data/quests.json')
        .then(response => response.json())
        .then(data => {
            if (!container) return;
            container.innerHTML = '';

            data.forEach(quest => {
                const questDiv = document.createElement('div');
                questDiv.classList.add('quest');

                let rewardsHtml = quest.rewards.join(', ');

                questDiv.innerHTML = `
                    <h3>${quest.name} ${quest.type === 'Boss' ? '<span style="color: #e4b544;">(Boss)</span>' : ''}</h3>
                    <p class="difficulty">Difficulté : ${quest.difficulty}</p>
                    <p>${quest.description}</p>
                    <p><strong>Récompenses :</strong> ${rewardsHtml}</p>
                `;
                container.appendChild(questDiv);
            });
        })
        .catch(error => {
            console.error('Error loading quests data:', error);
            if (container) container.innerHTML = '<p style="color: #ff6b6b;">Erreur lors du chargement des quêtes.</p>';
        });
});
