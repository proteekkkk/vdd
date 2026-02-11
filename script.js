document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const question = document.getElementById('question');
    const message = document.getElementById('message');
    const musicToggle = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');
    const cursor = document.querySelector('.cursor-heart');
    const questionContainer = document.querySelector('.question-container');
    const mainContainer = document.querySelector('.container');

    // Music Autoplay on first interaction
    let musicStarted = false;
    document.body.addEventListener('click', () => {
        if (!musicStarted) {
            bgMusic.play().catch(e => console.log("Audio play failed", e));
            musicStarted = true;
            musicToggle.innerHTML = '🔇';
        }
    }, { once: true });

    // Questions Sequence
    const questions = [
        "Hi mutuuuuuu",
        "ummhhhaaaaa ",
        "not so nice i tried okk? ✨",
        "Are you ready for a surprise momyyyyy? "
    ]; // Add more if needed
    let questionIndex = 0;

    // Initial State: Show pre-questions first
    mainContainer.style.display = 'none';
    questionContainer.style.display = 'block';

    // Setup first question
    const qText = document.createElement('h1');
    qText.className = 'question-text';
    qText.innerText = questions[0];

    // Create Next button for sequence
    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn yes-btn';
    nextBtn.innerText = 'Next ➡️';
    nextBtn.onclick = nextQuestion;

    questionContainer.appendChild(qText);
    questionContainer.appendChild(nextBtn);

    function nextQuestion() {
        questionIndex++;
        if (questionIndex < questions.length) {
            qText.innerText = questions[questionIndex];
        } else {
            // End of sequence, show main proposal
            questionContainer.style.display = 'none';
            mainContainer.style.display = 'block';
        }
    }

    // Music Toggle
    musicToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (bgMusic.paused) {
            bgMusic.play();
            musicToggle.innerHTML = '🔇';
        } else {
            bgMusic.pause();
            musicToggle.innerHTML = '🎵';
        }
    });

    // Custom Cursor Movement
    document.addEventListener('mousemove', (e) => {
        if (cursor) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        }
    });

    // No Button Interaction (Run Away)
    const moveNoButton = () => {
        const btnRect = noBtn.getBoundingClientRect();
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const margin = 50;
        const maxLeft = viewportWidth - btnRect.width - margin;
        const maxTop = viewportHeight - btnRect.height - margin;
        const newLeft = Math.max(margin, Math.random() * maxLeft);
        const newTop = Math.max(margin, Math.random() * maxTop);

        noBtn.style.position = 'fixed';
        noBtn.style.left = newLeft + 'px';
        noBtn.style.top = newTop + 'px';
    };

    noBtn.addEventListener('mouseover', moveNoButton);
    // Bind click/touch prevention
    const preventAction = (e) => { e.preventDefault(); moveNoButton(); };
    noBtn.addEventListener('click', preventAction);
    noBtn.addEventListener('touchstart', preventAction);

    // Yes Button Interaction
    yesBtn.addEventListener('click', () => {
        // Hide containers
        mainContainer.style.display = 'none';
        questionContainer.style.display = 'none';

        // Show Memories Full Screen
        const memories = document.getElementById('memories');
        memories.classList.add('visible');

        // Confetti
        triggerConfetti();
        document.querySelector('.hearts-bg').style.animationDuration = "20s";

        // Intensify Emoji Rain
        setInterval(createEmojiRain, 10000);

        // Start Slideshow Movement
        startFloatingGallery();

        // Add "I Love You" Background Pattern
        createLovePattern();

        // Start Background Video
        const video = document.getElementById('bg-video');
        if (video) {
            video.classList.remove('hidden');
            video.classList.add('visible');
            video.play().catch(e => console.log("Video play failed", e));
        }
    });

    function triggerConfetti() {
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
        const random = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) return clearInterval(interval);
            const particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);

        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }

    // Start initial background effects
    createEmojiRain();
    setInterval(spawnQuote, 4000);
});

// Helper Functions
function loadImage(event, previewId) {
    const input = event.target;
    const preview = document.getElementById(previewId);
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            preview.src = e.target.result;
            preview.style.display = 'block';
            if (preview.nextElementSibling && preview.nextElementSibling.classList.contains('upload-hint')) {
                preview.nextElementSibling.style.display = 'none';
            }
        }
        reader.readAsDataURL(input.files[0]);
    }
}

function createEmojiRain() {
    const emojis = ['😘', '🌹', '🌺', '💖', '💌', '💕', '🥰', '💋'];
    const container = document.querySelector('.background-effects');
    if (!container) return; // safety

    // Spawn a few
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.classList.add('emoji-rain');
            emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];

            emoji.style.left = Math.random() * 100 + 'vw';
            emoji.style.animationDuration = Math.random() * 3 + 2 + 's'; // 2-5s
            emoji.style.opacity = Math.random();
            emoji.style.fontSize = Math.random() * 20 + 20 + 'px';

            container.appendChild(emoji);

            setTimeout(() => {
                emoji.remove();
            }, 5000);
        }, i * 300);
    }
}

const quotes = [
    "i wanna kiss youuuuuuu 💖",
    "Every love story is beautiful, but ours is my favorite 📖",
    "I love you more than myselffffffffffff",
    "You're the best thing that happened to mee",
    "My heart beats for you 💓",
    "Together is a wonderful place to be 🏡",
    "You are my sunshine ☀️",
    "Thinking of you makes me  hardddddddddddddddddd💋💋💋💋",
    "wanna fuckkkkk?😘",
    "ummhhhaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa😘😘😘😘😘",
    "suckkkk meeeeeee 😘😘😘😘😘😘",
    "why are you so hottttttttttttttttttttt?😘😘😘",
    "love me love me love me love me love me love me love me love me fuck me fuck me love meeeeeeeeeeeeeeee😘😘😘",

];

function spawnQuote() {
    const quote = document.createElement('div');
    quote.classList.add('floating-quote');
    quote.innerText = quotes[Math.floor(Math.random() * quotes.length)];
    quote.style.top = Math.random() * 80 + 10 + 'vh';
    document.body.appendChild(quote);
    setTimeout(() => { quote.remove(); }, 8000);
}

function startFloatingGallery() {
    const cards = document.querySelectorAll('.memory-card');
    cards.forEach(card => {
        card.style.left = Math.random() * 80 + 'vw';
        card.style.top = Math.random() * 80 + 'vh';
        card.style.animationDelay = Math.random() * 5 + 's';
        card.style.animationDuration = Math.random() * 10 + 20 + 's';
        card.style.opacity = 1;
    });
}

function createLovePattern() {
    const bg = document.createElement('div');
    bg.className = 'love-pattern';
    let pattern = "";
    for (let i = 0; i < 600; i++) {
        pattern += "I LOVE YOU   💖   ";
    }
    bg.innerText = pattern;
    document.body.appendChild(bg);
}
