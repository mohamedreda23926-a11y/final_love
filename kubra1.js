// تاريخ البداية
const startDate = new Date("October 28, 2025 00:00:00").getTime();

function unlockStory() {
    const passInput = document.getElementById("pass-input");
    const secretWord = "محبتش قدك"; // <--- اكتب الكلمة اللي انت عايزها هنا

    if (passInput.value === secretWord) {
        // لو الكلمة صح:
        const music = document.getElementById("bg-music");
        music.play();

        document.getElementById("login-page").classList.add("hidden");
        const storyPage = document.getElementById("story-page");
        storyPage.classList.remove("hidden");
        
        setInterval(updateTimer, 1000);
    } else {
        // لو الكلمة غلط:
        alert("تؤ تؤ.. الكلمة غلط! فكري تاني يكوتي 😂");
        passInput.style.border = "2px solid red";
        passInput.value = ""; // بيمسح اللي كتبته عشان تحاول تاني
    }
}

function updateTimer() {
    const now = new Date().getTime();
    const diff = now - startDate;

    document.getElementById("years").innerText = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
    document.getElementById("months").innerText = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
    document.getElementById("days").innerText = Math.floor((diff % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
    document.getElementById("hours").innerText = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    document.getElementById("minutes").innerText = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    document.getElementById("seconds").innerText = Math.floor((diff % (1000 * 60)) / 1000);
}
const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const hearts = [];

class Heart {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.size = Math.random() * 15 + 5;
        this.speed = Math.random() * 1.5 + 0.5;
        this.opacity = Math.random() * 0.5 + 0.3;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = '#ff4d6d';
        ctx.beginPath();
        const topCurveHeight = this.size * 0.3;
        ctx.moveTo(this.x, this.y + topCurveHeight);
        // رسم شكل القلب بالـ Bezier Curves
        ctx.bezierCurveTo(this.x, this.y, this.x - this.size / 2, this.y, this.x - this.size / 2, this.y + topCurveHeight);
        ctx.bezierCurveTo(this.x - this.size / 2, this.y + (this.size + topCurveHeight) / 2, this.x, this.y + (this.size + topCurveHeight) / 2, this.x, this.y + this.size);
        ctx.bezierCurveTo(this.x, this.y + (this.size + topCurveHeight) / 2, this.x + this.size / 2, this.y + (this.size + topCurveHeight) / 2, this.x + this.size / 2, this.y + topCurveHeight);
        ctx.bezierCurveTo(this.x + this.size / 2, this.y, this.x, this.y, this.x, this.y + topCurveHeight);
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.y -= this.speed;
        if (this.y < -this.size) {
            this.reset();
        }
    }
}

function initHearts() {
    for (let i = 0; i < 50; i++) {
        hearts.push(new Heart());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(heart => {
        heart.update();
        heart.draw();
    });
    requestAnimationFrame(animate);
}

// تشغيل الأنيميشن
initHearts();
animate();

// إعادة ضبط الحجم عند تغيير حجم الشاشة
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});