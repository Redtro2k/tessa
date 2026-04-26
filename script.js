const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < triggerBottom) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

const canvas = document.getElementById('petal-canvas');
const ctx = canvas.getContext('2d');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let petals = [];
const petalCount = reduceMotion ? 0 : 34;
const petalColors = ['#f6b91b', '#ffd66b', '#e79c18', '#f4c94f'];

const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
};

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Petal {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height;
        this.size = Math.random() * 12 + 8;
        this.speedX = Math.random() * 0.7 - 0.35;
        this.speedY = Math.random() * 0.8 + 0.35;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 1.4 - 0.7;
        this.opacity = Math.random() * 0.3 + 0.18;
        this.color = petalColors[Math.floor(Math.random() * petalColors.length)];
    }

    update() {
        this.x += this.speedX + Math.sin(this.y / 50);
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;

        if (this.y > canvas.height) {
            this.reset();
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.globalAlpha = this.opacity;
        
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(this.size / 2, -this.size, this.size, 0);
        ctx.quadraticCurveTo(this.size / 2, this.size, 0, 0);
        ctx.fill();
        
        ctx.restore();
    }
}

const initPetals = () => {
    petals = [];
    for (let i = 0; i < petalCount; i++) {
        petals.push(new Petal());
    }
};

const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    petals.forEach(petal => {
        petal.update();
        petal.draw();
    });
    requestAnimationFrame(animate);
};

initPetals();
if (!reduceMotion) {
    animate();
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
