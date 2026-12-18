
/* =================================
   LOKESH BALINENI PORTFOLIO
   YOUTUBE VIDEO COLLECTION
================================= */

const videoProjects = {
  video: [
    "xhW5M9KNFXo",
    "ni-NiIhS82c",
    "x0bF7LRzyRw",
    "Lf9GzoqHu6s",
    "C62CXvO0Zg0"
  ],

  political: [
    "dy_NyJ886Mk",
    "0doJYZxsY8Y",
    "slrKbImyruI",
    "kW_vmdV-KIk",
    "tTDbV0mGAV8",
    "VIAQVyj-vqU",
    "u_iWP5Cw5kE",
    "qEYAS0MHPbI",
    "DlVxYvITpJk"
  ],

  youtube: [
    "ub9uCfzpmis",
    "5Gs5ftzyfPo",
    "LJbTXe42dTM",
    "qPfG4vMe7Ic"
  ]
};

/* LOAD VIDEOS */

function loadVideos(category, elementId) {
  const container = document.getElementById(elementId);

  if (!container) return;

  videoProjects[category].forEach((videoId, index) => {

    const card = document.createElement("div");
    card.className = "video-card";

    const frame = document.createElement("iframe");

    frame.src = `https://www.youtube-nocookie.com/embed/${videoId}`;
    frame.title = `${category} video ${index + 1}`;
    frame.loading = "lazy";

    frame.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;

    const number = document.createElement("span");
    number.className = "video-number";

    number.textContent =
      `${String(index + 1).padStart(2, "0")} / ` +
      `${String(videoProjects[category].length).padStart(2, "0")}`;

    card.appendChild(frame);
    card.appendChild(number);

    container.appendChild(card);
  });
}

loadVideos("video", "videoGallery");
loadVideos("political", "politicalGallery");
loadVideos("youtube", "youtubeGallery");

/* CATEGORY SLIDER */

const slides = [...document.querySelectorAll(".category-slide")];
const tabs = [...document.querySelectorAll(".tab")];

let currentSlide = 0;

function showSlide(index) {

  if (!slides.length) return;

  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentSlide);
  });

  tabs.forEach((tab, i) => {
    tab.classList.toggle("active", i === currentSlide);
  });

  const counter = document.getElementById("slideCounter");

  if (counter) {
    counter.textContent =
      `${String(currentSlide + 1).padStart(2, "0")} / ` +
      `${String(slides.length).padStart(2, "0")}`;
  }

  if (slides[currentSlide]) {
    history.replaceState(
      null,
      "",
      "#" + slides[currentSlide].id
    );
  }
}

/* PREVIOUS AND NEXT */

document.getElementById("prevSlide")?.addEventListener("click", () => {
  showSlide(currentSlide - 1);
});

document.getElementById("nextSlide")?.addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

/* CATEGORY TABS */

tabs.forEach(tab => {

  tab.addEventListener("click", () => {
    showSlide(Number(tab.dataset.slide));
  });

});

/* KEYBOARD NAVIGATION */

document.addEventListener("keydown", event => {

  const tag = document.activeElement?.tagName;

  if (tag === "INPUT" || tag === "TEXTAREA") return;

  if (event.key === "ArrowRight") {
    showSlide(currentSlide + 1);
  }

  if (event.key === "ArrowLeft") {
    showSlide(currentSlide - 1);
  }

});

/* OPEN CATEGORY FROM URL */

if (slides.length) {

  const initialCategory = window.location.hash.replace("#", "");

  const initialIndex = slides.findIndex(
    slide => slide.id === initialCategory
  );

  showSlide(initialIndex >= 0 ? initialIndex : 0);
}

/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("open");

  menuToggle.textContent = isOpen ? "×" : "☰";
  menuToggle.setAttribute("aria-expanded", String(isOpen));

});

navLinks?.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    if (menuToggle) {
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    }

  });

});

/* CURRENT YEAR */

document.querySelectorAll("#year").forEach(element => {
  element.textContent = new Date().getFullYear();
});
