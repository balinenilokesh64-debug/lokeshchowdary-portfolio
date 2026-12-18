
const IMAGE_BASE =
  "https://raw.githubusercontent.com/balinenilokesh64-debug/lokeshchowdary-portfolio/main/images/";

const designImages = [
  "design1.jpg",
  "design2.jpg",
  "design3.jpg",
  "design4.jpg",
  "design5.jpg",
  "design6.jpg",
  "design7.jpg",
  "design8.jpg",
  "design9.jpg",
  "design10.jpg",
  "design11.jpg",
  "design12.jpg"
];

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

// DESIGN GALLERY
function loadDesigns() {
  const gallery = document.getElementById("designGallery");
  if (!gallery) return;

  designImages.forEach((filename, index) => {
    const card = document.createElement("div");
    card.className = "design-card";

    const img = document.createElement("img");
    img.src = IMAGE_BASE + filename;
    img.alt = `Design project ${index + 1}`;
    img.loading = "lazy";

    img.onerror = () => card.remove();

    const caption = document.createElement("span");
    caption.textContent =
      `${String(index + 1).padStart(2, "0")} / DESIGN`;

    card.appendChild(img);
    card.appendChild(caption);
    gallery.appendChild(card);
  });
}

// YOUTUBE VIDEO GALLERY
function loadVideos(category, elementId) {
  const container = document.getElementById(elementId);
  if (!container) return;

  videoProjects[category].forEach((videoId, index) => {
    const card = document.createElement("div");
    card.className = "video-card";

    const frame = document.createElement("iframe");
    frame.src =
      `https://www.youtube-nocookie.com/embed/${videoId}`;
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

loadDesigns();
loadVideos("video", "videoGallery");
loadVideos("political", "politicalGallery");
loadVideos("youtube", "youtubeGallery");

// CATEGORY SLIDER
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

  history.replaceState(null, "", "#" + slides[currentSlide].id);
}

document.getElementById("prevSlide")?.addEventListener("click", () => {
  showSlide(currentSlide - 1);
});

document.getElementById("nextSlide")?.addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    showSlide(Number(tab.dataset.slide));
  });
});

// KEYBOARD NAVIGATION
document.addEventListener("keydown", event => {
  if (["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;

  if (event.key === "ArrowRight") showSlide(currentSlide + 1);
  if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
});

// OPEN CATEGORY FROM URL
const initialCategory = location.hash.slice(1);
const initialIndex = slides.findIndex(s => s.id === initialCategory);
showSlide(initialIndex >= 0 ? initialIndex : 0);

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  navLinks?.classList.toggle("open");
});

navLinks?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// FOOTER YEAR
document.querySelectorAll("#year").forEach(el => {
  el.textContent = new Date().getFullYear();
});
