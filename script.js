
/* ======================================
   LOKESH BALINENI PORTFOLIO
   COMPLETE WEBSITE JAVASCRIPT
====================================== */

/* GITHUB IMAGE SOURCE */

const IMAGE_BASE =
  "https://raw.githubusercontent.com/balinenilokesh64-debug/lokeshchowdary-portfolio/main/images/";

/* DESIGN WORKS */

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

/* YOUTUBE VIDEOS */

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

/* ======================================
   DESIGN IMAGE GALLERY
====================================== */

function loadDesigns() {

  const gallery = document.getElementById("designGallery");

  if (!gallery) return;

  designImages.forEach((filename, index) => {

    const card = document.createElement("div");
    card.className = "design-card";

    const img = document.createElement("img");

    img.src = IMAGE_BASE + encodeURIComponent(filename);
    img.alt = `Design project ${index + 1}`;
    img.loading = "lazy";

    img.onerror = () => {
      card.remove();
    };

    const caption = document.createElement("span");

    caption.textContent =
      `${String(index + 1).padStart(2, "0")} / DESIGN`;

    card.appendChild(img);
    card.appendChild(caption);

    gallery.appendChild(card);

    card.addEventListener("click", () => {
      openImagePreview(img.src);
    });

  });

}

/* ======================================
   DESIGN IMAGE LIGHTBOX
====================================== */

function openImagePreview(src) {

  const lightbox = document.getElementById("imageLightbox");
  const preview = document.getElementById("previewImage");

  if (!lightbox || !preview) return;

  preview.src = src;

  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";

}

function closeImagePreview() {

  const lightbox = document.getElementById("imageLightbox");

  if (!lightbox) return;

  lightbox.classList.remove("open");
  document.body.style.overflow = "";

}

document.getElementById("closePreview")?.addEventListener(
  "click",
  closeImagePreview
);

document.getElementById("imageLightbox")?.addEventListener(
  "click",
  event => {
    if (event.target.id === "imageLightbox") {
      closeImagePreview();
    }
  }
);

/* ======================================
   YOUTUBE VIDEO GALLERY
====================================== */

function loadVideos(category, elementId) {

  const container = document.getElementById(elementId);

  if (!container) return;

  videoProjects[category].forEach((videoId, index) => {

    const card = document.createElement("div");
    card.className = "video-card";

    const frame = document.createElement("iframe");

    frame.src =
      `https://www.youtube-nocookie.com/embed/${videoId}`;

    frame.title =
      `${category} video ${index + 1}`;

    frame.loading = "lazy";

    frame.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

    frame.referrerPolicy =
      "strict-origin-when-cross-origin";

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

/* LOAD ALL PROJECTS */

loadDesigns();

loadVideos("video", "videoGallery");

loadVideos("political", "politicalGallery");

loadVideos("youtube", "youtubeGallery");

/* ======================================
   CATEGORY SLIDER
====================================== */

const slides = [
  ...document.querySelectorAll(".category-slide")
];

const tabs = [
  ...document.querySelectorAll(".tab")
];

let currentSlide = 0;

function showSlide(index) {

  if (!slides.length) return;

  currentSlide =
    (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {

    slide.classList.toggle(
      "active",
      i === currentSlide
    );

  });

  tabs.forEach((tab, i) => {

    tab.classList.toggle(
      "active",
      i === currentSlide
    );

  });

  const counter =
    document.getElementById("slideCounter");

  if (counter) {

    counter.textContent =
      `${String(currentSlide + 1).padStart(2, "0")} / ` +
      `${String(slides.length).padStart(2, "0")}`;

  }

  history.replaceState(
    null,
    "",
    "#" + slides[currentSlide].id
  );

}

/* PREVIOUS BUTTON */

document.getElementById("prevSlide")?.addEventListener(
  "click",
  () => {
    showSlide(currentSlide - 1);
  }
);

/* NEXT BUTTON */

document.getElementById("nextSlide")?.addEventListener(
  "click",
  () => {
    showSlide(currentSlide + 1);
  }
);

/* CATEGORY TAB BUTTONS */

tabs.forEach(tab => {

  tab.addEventListener("click", () => {

    showSlide(Number(tab.dataset.slide));

  });

});

/* KEYBOARD CONTROLS */

document.addEventListener("keydown", event => {

  if (
    event.key === "Escape" &&
    document.getElementById("imageLightbox")?.classList.contains("open")
  ) {
    closeImagePreview();
    return;
  }

  if (
    ["INPUT", "TEXTAREA"].includes(
      document.activeElement?.tagName
    )
  ) {
    return;
  }

  if (event.key === "ArrowRight") {
    showSlide(currentSlide + 1);
  }

  if (event.key === "ArrowLeft") {
    showSlide(currentSlide - 1);
  }

});

/* OPEN CATEGORY USING URL HASH */

if (slides.length) {

  const initialCategory =
    window.location.hash.replace("#", "");

  const initialIndex =
    slides.findIndex(slide => slide.id === initialCategory);

  showSlide(initialIndex >= 0 ? initialIndex : 0);

}

/* ======================================
   MOBILE NAVIGATION
====================================== */

const menuToggle =
  document.getElementById("menuToggle");

const navLinks =
  document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {

  const isOpen =
    navLinks.classList.toggle("open");

  menuToggle.textContent =
    isOpen ? "×" : "☰";

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

});

navLinks?.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    if (menuToggle) {

      menuToggle.textContent = "☰";

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

    }

  });

});

/* ======================================
   FOOTER YEAR
====================================== */

document.querySelectorAll("#year").forEach(element => {

  element.textContent =
    new Date().getFullYear();

});
