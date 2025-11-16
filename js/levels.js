document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('levels-table-container');

    fetch('data/levels.json')
        .then(response => response.json())
        .then(data => {
            if (!container) return;
            container.innerHTML = '';

            const table = document.createElement('table');
            const thead = document.createElement('thead');
            thead.innerHTML = `
                <tr>
                    <th>Niveau</th>
                    <th>XP Requis</th>
                    <th>HP de base</th>
                    <th>Bonifications & Déblocages</th>
                </tr>
            `;
            table.appendChild(thead);

            const tbody = document.createElement('tbody');
            data.forEach(level => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${level.level}</td>
                    <td>${level.xp_required.toLocaleString()}</td>
                    <td>${level.base_hp}</td>
                    <td>${level.unlocks}</td>
                `;
                tbody.appendChild(row);
            });
            table.appendChild(tbody);

            container.appendChild(table);
        })
        .catch(error => {
            console.error('Error loading levels data:', error);
            if (container) container.innerHTML = '<p style="color: #ff6b6b;">Erreur lors du chargement des niveaux.</p>';
        });
});
