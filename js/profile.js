document.addEventListener('DOMContentLoaded', () => {
    const characterDataString = localStorage.getItem('characterProfile');

    if (!characterDataString) {
        const nameElement = document.getElementById('char-name');
        if(nameElement) {
            nameElement.textContent = 'Aucun Profil Trouvé';
            nameElement.style.color = '#ff3b3b';
        }
        // Optionnel : masquer le reste des infos si aucun profil n'est trouvé
        const profileBody = document.querySelector('.profile-body');
        if(profileBody) profileBody.style.display = 'none';
        return;
    }

    const characterData = JSON.parse(characterDataString);

    // Mettre à jour les éléments de la page
    document.getElementById('char-name').textContent = characterData.name;
    document.getElementById('char-level').textContent = `Niv. ${characterData.level}`;
    document.getElementById('char-rank').textContent = `Rang ${characterData.rank}`;
    document.getElementById('char-avatar').src = characterData.avatar;
    
    document.getElementById('char-hp').textContent = `${characterData.hp} / ${characterData.hp}`;
    document.getElementById('char-str').textContent = characterData.str;
    document.getElementById('char-agi').textContent = characterData.agi;
    document.getElementById('char-int').textContent = characterData.int;

    document.getElementById('char-element').textContent = characterData.element;
    document.getElementById('char-style').textContent = characterData.style || 'Non défini';

    // Bonus: changer la couleur de la bordure en fonction de l'élément
    const elementColors = {
        feu: '#ff3b3b',
        eau: '#00aaff',
        nature: '#3fd16f',
        tonnerre: '#e4b544',
        ombre: '#7d3af2',
        lumiere: '#ffffff'
    };
    const statusWindow = document.getElementById('status-window');
    if (statusWindow && elementColors[characterData.element]) {
        const color = elementColors[characterData.element];
        statusWindow.style.borderColor = color;
        statusWindow.style.boxShadow = `0 0 25px ${color}55`;
        
        const rankElement = document.getElementById('char-rank');
        if(rankElement) rankElement.style.color = color;
    }
});