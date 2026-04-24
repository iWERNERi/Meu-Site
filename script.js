// LOADER
window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});

// DARK MODE
const btn = document.getElementById("toggleTheme");

btn.onclick = () => {
  document.body.classList.toggle("light");
};

// PARTÍCULAS
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 60; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: 2,
    speedX: Math.random() - 0.5,
    speedY: Math.random() - 0.5
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += p.speedX;
    p.y += p.speedY;

    ctx.fillStyle = "red";
    ctx.fillRect(p.x, p.y, p.size, p.size);
  });

  requestAnimationFrame(animateParticles);
}

animateParticles();

// EFEITO 3D NO MOUSE
const parallax = document.getElementById("parallax");

document.addEventListener("mousemove", (e) => {
  let x = (window.innerWidth / 2 - e.pageX) / 30;
  let y = (window.innerHeight / 2 - e.pageY) / 30;

  parallax.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});