
const canvas = document.getElementById("loveCanvas");
const ctx = canvas.getContext("2d");

const word = document.getElementById("word");
const heartMessage = document.getElementById("heartMessage");

let W, H;
let drops = [];
let particles = [];
let scene = 0;
let sceneTime = Date.now();

function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;

    drops = Array.from(
        { length: Math.floor(W / 15) },
        () => Math.random() * -100
    );

    makeParticles();
}

function makeParticles() {
    particles = [];

    const scale = Math.min(W, H) * 0.012;

    for (let t = 0; t < Math.PI * 2; t += 0.025) {
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t));

        particles.push({
            x: Math.random() * W,
            y: Math.random() * H,
            targetX: W / 2 + x * scale,
            targetY: H / 2 + y * scale,
            size: Math.random() * 2 + 0.7
        });
    }
}

function rain() {
    const chars = "01LOVE♡<>/{}*";

    ctx.font = "12px monospace";

    drops.forEach((y, i) => {
        ctx.fillStyle = "#ff75cf";

        ctx.fillText(
            chars[Math.floor(Math.random() * chars.length)],
            i * 15,
            y * 15
        );

        if (y * 15 > H && Math.random() > 0.97) {
            drops[i] = 0;
        }

        drops[i] += 0.6;
    });
}

function drawParticles() {
    particles.forEach(p => {
        p.x += (p.targetX - p.x) * 0.025;
        p.y += (p.targetY - p.y) * 0.025;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fillStyle = "#ff4db8";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#ff1493";
        ctx.fill();
    });

    ctx.shadowBlur = 0;
}

function changeScene() {
    const elapsed = (Date.now() - sceneTime) / 1000;

    if (scene === 0 && elapsed > 5) {
        word.textContent = "Hello";
        word.classList.add("show");
        scene = 1;
        sceneTime = Date.now();
    }

    else if (scene === 1 && elapsed > 4) {
        word.textContent = "Sister Osama";
        scene = 2;
        sceneTime = Date.now();
    }

    else if (scene === 2 && elapsed > 4) {
        word.classList.remove("show");
        scene = 3;
        sceneTime = Date.now();
    }

    else if (scene === 3 && elapsed > 5) {
        heartMessage.classList.add("show");
        scene = 4;
    }
}

function animate() {
    ctx.fillStyle = "rgba(2, 2, 4, 0.18)";
    ctx.fillRect(0, 0, W, H);

    rain();

    if (scene >= 3) {
        drawParticles();
    }

    changeScene();

    requestAnimationFrame(animate);
}

window.addEventListener("resize", resize);

resize();
animate();
