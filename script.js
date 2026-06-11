document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.getElementById('game-cursor');

    document.addEventListener('mousemove', (e) => {
        if (!cursor) return;
        cursor.style.left = `${e.clientX - 10}px`;
        cursor.style.top = `${e.clientY - 10}px`;
    });

    function refreshInteractables() {
        document.querySelectorAll('.interactable').forEach((el) => {
            el.addEventListener('mouseenter', () => cursor?.classList.add('hovering'));
            el.addEventListener('mouseleave', () => cursor?.classList.remove('hovering'));
        });
    }

    refreshInteractables();

    document.addEventListener('mousedown', (e) => {
        const ripple = document.createElement('div');
        ripple.classList.add('click-ripple');
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });

    const canvas = document.getElementById('ink-particles');
    const ctx = canvas.getContext('2d');
    const particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    for (let i = 0; i < 35; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2 + 0.5,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5
        });
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#2a2a2a';

        particles.forEach((p) => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(animateParticles);
    }

    animateParticles();

    const feedbackForm = document.getElementById('feedbackForm');
    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Review submitted successfully. Thank you for sharing your movie report!');
        feedbackForm.reset();
        closeFeedbackForm();
    });
});

function switchScreen() {
    const pageOne = document.getElementById('page-1');
    const pageTwo = document.getElementById('page-2');

    pageOne.classList.add('hidden');
    pageTwo.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showFeedbackForm() {
    const form = document.getElementById('feedbackForm');
    form.classList.remove('hidden');
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function closeFeedbackForm() {
    document.getElementById('feedbackForm').classList.add('hidden');
}
