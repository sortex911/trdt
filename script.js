const root = document.documentElement;
const body = document.body;
const glow = document.querySelector(".cursor-glow");
const navToggle = document.querySelector(".nav-toggle");

window.addEventListener("pointermove", (event) => {
  const x = `${(event.clientX / window.innerWidth) * 100}%`;
  const y = `${(event.clientY / window.innerHeight) * 100}%`;
  root.style.setProperty("--x", x);
  root.style.setProperty("--y", y);
  if (glow) {
    glow.style.setProperty("--x", x);
    glow.style.setProperty("--y", y);
  }
});

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = body.classList.toggle("menu-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll(".contact-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    button.textContent = "Message Ready";
    window.setTimeout(() => {
      button.textContent = "Send Message";
      form.reset();
    }, 1800);
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".section-reveal").forEach((section, index) => {
  section.style.transitionDelay = `${Math.min(index * 80, 260)}ms`;
  revealObserver.observe(section);
});

const canvas = document.getElementById("particle-canvas");
const context = canvas?.getContext("2d");
const particles = [];
let width = 0;
let height = 0;
let animationFrame = 0;

function resizeCanvas() {
  if (!canvas || !context) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function createParticles() {
  particles.length = 0;
  const count = Math.min(96, Math.floor((width * height) / 13000));
  for (let index = 0; index < count; index += 1) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.8 + 0.8,
      hue: Math.random() > 0.5 ? 188 : 145,
    });
  }
}

function drawParticles() {
  if (!context) return;
  context.clearRect(0, 0, width, height);

  for (const particle of particles) {
    particle.x += particle.vx;
    particle.y += particle.vy;

    if (particle.x < 0 || particle.x > width) particle.vx *= -1;
    if (particle.y < 0 || particle.y > height) particle.vy *= -1;

    context.beginPath();
    context.fillStyle = `hsla(${particle.hue}, 100%, 68%, 0.74)`;
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fill();
  }

  for (let a = 0; a < particles.length; a += 1) {
    for (let b = a + 1; b < particles.length; b += 1) {
      const first = particles[a];
      const second = particles[b];
      const distance = Math.hypot(first.x - second.x, first.y - second.y);
      if (distance < 135) {
        context.strokeStyle = `rgba(83, 231, 255, ${0.16 * (1 - distance / 135)})`;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(first.x, first.y);
        context.lineTo(second.x, second.y);
        context.stroke();
      }
    }
  }

  animationFrame = window.requestAnimationFrame(drawParticles);
}

function restartCanvas() {
  window.cancelAnimationFrame(animationFrame);
  resizeCanvas();
  createParticles();
  drawParticles();
}

if (canvas && context) {
  restartCanvas();
  window.addEventListener("resize", restartCanvas);
}
