
const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 30);
}, { passive: true });

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const open = navLinks.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${(index % 5) * 70}ms`;
  observer.observe(element);
});

const ring = document.querySelector(".cursor-ring");
const dot = document.querySelector(".cursor-dot");

if (window.matchMedia("(pointer:fine)").matches) {
  let x = 0, y = 0, rx = 0, ry = 0;

  document.addEventListener("mousemove", event => {
    x = event.clientX;
    y = event.clientY;
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
  });

  function moveCursor() {
    rx += (x - rx) * 0.16;
    ry += (y - ry) * 0.16;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(moveCursor);
  }
  moveCursor();
} else {
  ring.remove();
  dot.remove();
}

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", () => {
  const button = document.querySelector(".submit");
  button.disabled = true;
  button.textContent = "Sending...";
});
