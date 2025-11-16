document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    if (!form) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Empêche l'envoi classique du formulaire

        // Récupérer les données du formulaire
        const characterData = {
            name: document.getElementById('name').value,
            element: document.getElementById('element').value,
            style: document.getElementById('style').value,
            history: document.getElementById('history').value,
            avatar: document.getElementById('avatar').value || 'assets/img/characters/placeholder.png',
            
            // Stats de base
            level: 1,
            rank: 'G',
            hp: 100,
            str: 10,
            agi: 10,
            int: 10
        };

        // Sauvegarder dans le localStorage
        localStorage.setItem('characterProfile', JSON.stringify(characterData));

        // Rediriger vers la page de profil
        window.location.href = 'profile.html';
    });
});
