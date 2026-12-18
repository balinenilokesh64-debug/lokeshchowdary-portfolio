
const IMAGE_BASE =
  "https://raw.githubusercontent.com/balinenilokesh64-debug/lokeshchowdary-portfolio/main/images/";

const projects = {
  design: [
    "design.jpg",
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
    "design12.jpg",
    "food.jpg",
    "hand.png.png"
  ],
  political: [
    "political.jpg"
  ],
  youtube: [
    "youtube.jpg",
    "thumb1.jpg",
    "thumb2.jpg",
    "thumb3.jpg",
    "thumb4.jpg",
    "thumb5.jpg",
    "thumb6.jpg",
    "thumb7.jpg",
    "thumb8.jpg",
    "thumb9.jpg",
    "thumb10.jpg",
    "thumbs.jpg"
  ]
};

document.querySelectorAll("#year").forEach(el => {
  el.textContent = new Date().getFullYear();
});

// Build galleries and detect image aspect ratio
const allImages = [];

function buildGallery(category, galleryId) {
  const gallery = document.getElementById(galleryId);
  if (!gallery) return;

  projects[category].forEach((filename, index) => {
    const item = document.createElement("div");
    item.className = "gallery-item";

    const img = document.createElement("img");
    img.src = IMAGE_BASE + encodeURIComponent(filename);
    img.alt = category + " project " + (index + 1);
    img.loading = "lazy";

    const label = document.createElement("div");
    label.className = "image-label";
    label.textContent = filename;

    img.onload = () => {
      const ratio = img.naturalWidth / img.naturalHeight;

      // Landscape images get their own full-width row.
      // Square and portrait images appear in the 3-column gallery.
      if (ratio >= 1.45) {
        item.classList.add("wide");
      } else {
        item.classList.add("square");
      }
    };

    img.onerror = () => {
      item.classList.add("failed");
    };

    item.appendChild(img);
    item.appendChild(label);
    gallery.appendChild(item);

    allImages.push({
      src: img.src,
      element: item,
      category
    });

    item.addEventListener("click", () => {
      const visible = allImages.filter(entry =>
        entry.category === category &&
        !entry.element.classList.contains("failed")
      );
      openLightbox(visible, visible.indexOf(
        visible.find(entry => entry.element === item)
      ));
    });
  });
}

buildGallery("design", "designGallery");
buildGallery("political", "politicalGallery");
buildGallery("youtube", "youtubeGallery");

// Main category slider
const slides = [...document.querySelectorAll(".category-slide")];
const tabs = [...document.querySelectorAll(".tab")];
const counter = document.getElementById("slideCounter");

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

  if (counter) {
    counter.textContent =
      String(currentSlide + 1).padStart(2, "0") +
      " / " +
      String(slides.length).padStart(2, "0");
  }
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

if (slides.length) {
  const hash = window.location.hash.replace("#", "");
  const hashIndex = slides.findIndex(slide => slide.id === hash);
  showSlide(hashIndex >= 0 ? hashIndex : 0);
}

// Keyboard navigation
document.addEventListener("keydown", event => {
  if (document.getElementById("lightbox")?.classList.contains("open")) {
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") moveLightbox(1);
    if (event.key === "ArrowLeft") moveLightbox(-1);
    return;
  }

  if (event.key === "ArrowRight") showSlide(currentSlide + 1);
  if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
});

// Image lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCounter = document.getElementById("lightboxCounter");

let lightboxItems = [];
let lightboxIndex = 0;

function openLightbox(items, index) {
  if (!lightbox || !items.length) return;

  lightboxItems = items;
  lightboxIndex = index;
  updateLightbox();
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}

function updateLightbox() {
  const item = lightboxItems[lightboxIndex];
  if (!item) return;

  lightboxImage.src = item.src;
  lightboxCounter.textContent =
    String(lightboxIndex + 1).padStart(2, "0") +
    " / " +
    String(lightboxItems.length).padStart(2, "0");
}

function moveLightbox(direction) {
  if (!lightboxItems.length) return;
  lightboxIndex =
    (lightboxIndex + direction + lightboxItems.length) %
    lightboxItems.length;
  updateLightbox();
}

function closeLightbox() {
  lightbox?.classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev")?.addEventListener("click", () => moveLightbox(-1));
document.getElementById("lightboxNext")?.addEventListener("click", () => moveLightbox(1));

lightbox?.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});
