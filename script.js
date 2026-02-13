// script.js (NO CHANGES NEEDED — just copy this exactly)
let musicPlaying = false;
const audio = document.getElementById('bg-music');

function createPetals() {
    const container = document.getElementById('petals-container');
    const flowers = ['🌸', '🌺', '🌷', '💐', '🌼', '🥀'];
    
    for (let i = 0; i < 80; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        
        const left = Math.random() * 100;
        const duration = Math.random() * 18 + 14;
        const delay = Math.random() * -25;
        const scale = Math.random() * 0.6 + 0.7;
        
        petal.style.left = `${left}vw`;
        petal.style.animationDuration = `${duration}s`;
        petal.style.animationDelay = `${delay}s`;
        petal.style.fontSize = `${scale * 2.8}rem`;
        petal.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        container.appendChild(petal);
        
        setTimeout(() => {
            if (petal.parentNode) petal.parentNode.removeChild(petal);
        }, (duration + Math.abs(delay)) * 1000 + 2000);
    }
}

function createSparkles() {
    const container = document.getElementById('sparkles');
    setInterval(() => {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        
        sparkle.style.left = Math.random() * 100 + 'vw';
        sparkle.style.top = Math.random() * 70 + 'vh';
        sparkle.style.animationDuration = (Math.random() * 0.8 + 0.6) + 's';
        
        container.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 2000);
    }, 80);
}

function sayYes() {
    confetti({
        particleCount: 180,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#ff9ed8', '#c084fc', '#fbbf24', '#a5f3fc']
    });
    
    setTimeout(() => {
        confetti({
            particleCount: 120,
            angle: 60,
            spread: 55,
            origin: { x: 0.3, y: 0.7 }
        });
    }, 180);
    
    setTimeout(() => {
        confetti({
            particleCount: 120,
            angle: 120,
            spread: 55,
            origin: { x: 0.7, y: 0.7 }
        });
    }, 320);
    
    document.getElementById('letter').scrollIntoView({ behavior: 'smooth' });
}

function pandaClick(id) {
    const messages = [
        "",
        "You are my favorite person in the whole wide world 🥹",
        "I would fight a thousand bad guys for you like in anime",
        "You make every day feel like the best episode",
        "My heart does the ‘doki doki’ every time I see you"
    ];
    
    const notif = document.createElement('div');
    notif.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 bg-white text-pink-600 px-8 py-4 rounded-3xl shadow-2xl flex items-center gap-4 text-lg z-50';
    notif.innerHTML = `
        🐼 &nbsp; ${messages[id]}
    `;
    document.body.appendChild(notif);
    
    setTimeout(() => {
        notif.style.transition = 'all 0.6s';
        notif.style.opacity = '0';
        notif.style.transform = 'translate(-50%, 30px)';
        setTimeout(() => notif.remove(), 600);
    }, 2800);
}

function finalYes() {
    confetti({
        particleCount: 300,
        spread: 120,
        origin: { y: 0.4 },
        colors: ['#ec4899', '#a855f7', '#f43f5e', '#eab308']
    });
    
    const yay = document.createElement('div');
    yay.className = 'fixed inset-0 bg-black/90 flex items-center justify-center z-[999]';
    yay.innerHTML = `
        <div class="text-center">
            <div class="text-8xl mb-8 animate-bounce">💖🐼💖</div>
            <h1 class="title-font text-7xl text-white">SHE SAID YES!!!</h1>
            <p class="text-3xl text-pink-300 mt-6">Forever starts now, my love</p>
            <button onclick="this.parentElement.parentElement.remove()" 
                    class="mt-12 px-10 py-6 text-2xl bg-white text-pink-600 rounded-3xl font-bold">Back to our story</button>
        </div>
    `;
    document.body.appendChild(yay);
}

function playMusic() {
    if (musicPlaying) {
        audio.pause();
        document.getElementById('music-text').textContent = 'Play Our Song';
    } else {
        audio.play();
        document.getElementById('music-text').textContent = 'Pause Music';
    }
    musicPlaying = !musicPlaying;
}

window.onload = function() {
    createPetals();
    createSparkles();
    
    setInterval(() => {
        const container = document.getElementById('petals-container');
        container.innerHTML = '';
        createPetals();
    }, 35000);
    
    console.log("%cMade with endless love for Arohi 🌸", "color:#ec4899; font-family:monospace; font-size:13px");
};