document.addEventListener('DOMContentLoaded', () => {
    const xpContainer = document.getElementById('xp-ranking-container');
    const questContainer = document.getElementById('quest-ranking-container');

    fetch('data/ranking.json')
        .then(response => response.json())
        .then(data => {
            if (xpContainer && data.xp_ranking) {
                xpContainer.innerHTML = '';
                const table = createTable(
                    ['Rang', 'Nom', 'Niveau', 'XP Total'],
                    data.xp_ranking,
                    ['rank', 'name', 'level', 'xp']
                );
                xpContainer.appendChild(table);
            }

            if (questContainer && data.quest_ranking) {
                questContainer.innerHTML = '';
                const table = createTable(
                    ['Rang', 'Nom', 'Quêtes Terminées'],
                    data.quest_ranking,
                    ['rank', 'name', 'quests_completed']
                );
                questContainer.appendChild(table);
            }
        })
        .catch(error => {
            console.error('Erreur lors du chargement des classements:', error);
            if (xpContainer) xpContainer.innerHTML = '<p style="color: #ff6b6b;">Erreur de chargement du classement XP.</p>';
            if (questContainer) questContainer.innerHTML = '<p style="color: #ff6b6b;">Erreur de chargement du classement des quêtes.</p>';
        });

    function createTable(headers, dataRows, dataKeys) {
        const table = document.createElement('table');
        
        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');
        headers.forEach(headerText => {
            const th = document.createElement('th');
            th.textContent = headerText;
            headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        table.appendChild(thead);

        const tbody = document.createElement('tbody');
        dataRows.forEach(rowData => {
            const row = document.createElement('tr');
            dataKeys.forEach(key => {
                const td = document.createElement('td');
                td.textContent = rowData[key] !== undefined ? rowData[key] : '';
                row.appendChild(td);
            });
            tbody.appendChild(row);
        });
        table.appendChild(tbody);

        return table;
    }
});
