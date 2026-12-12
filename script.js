const canvas = document.getElementById('estrelas');
const ctx = canvas.getContext('2d');
let estrelas = [];

function redimensionar() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function criarEstrelas() {
  estrelas = [];
  for (let i = 0; i < 120; i++) {
    estrelas.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5,
      vel: Math.random() * 0.4 + 0.1
    });
  }
}

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  estrelas.forEach(e => {
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fill();
    e.y += e.vel;
    if (e.y > canvas.height) { e.y = 0; e.x = Math.random() * canvas.width; }
  });
  requestAnimationFrame(animar);
}

window.addEventListener('resize', () => { redimensionar(); criarEstrelas(); });
redimensionar();
criarEstrelas();
animar();
