document.addEventListener('DOMContentLoaded', () => {
    const flowersContainer = document.getElementById('flower-burst-container');
    const mainContainer = document.getElementById('mainContainer');
    const sealButton = document.getElementById('sealButton');
    const envelope = document.getElementById('envelope');

    // 1. Generate Floating Flowers Immediately
    for (let i = 0; i < 35; i++) {
        setTimeout(() => {
            const flower = document.createElement('div');
            flower.className = 'gerbera';
            const types = ['🌸', '🌼', '🌺', '🌻', '🌷'];
            flower.innerText = types[Math.floor(Math.random() * types.length)];
            
            flower.style.left = Math.random() * 100 + 'vw';
            const duration = Math.random() * 2 + 3; // 3 to 5 seconds
            flower.style.animationDuration = duration + 's';
            
            flowersContainer.appendChild(flower);

            // Cleanup
            setTimeout(() => flower.remove(), duration * 1000);
        }, i * 150);
    }

    // 2. Show the envelope after 1.5 seconds
    setTimeout(() => {
        mainContainer.classList.add('visible');
    }, 1500);

    // 3. Open Message Logic
    sealButton.addEventListener('click', () => {
        envelope.classList.add('open');
    });
});