/**
 * Lumina Gallery — Image data, filters, and lightbox navigation
 */

const GALLERY_IMAGES = [
  {
    id: 1,
    title: "Morning Mist",
    category: "nature",
    src: "https://picsum.photos/seed/mist/800/600",
    srcLarge: "https://picsum.photos/seed/mist/1600/1200",
    alt: "Soft morning mist over a forest valley",
  },
  {
    id: 2,
    title: "Urban Geometry",
    category: "architecture",
    src: "https://picsum.photos/seed/urban/800/600",
    srcLarge: "https://picsum.photos/seed/urban/1600/1200",
    alt: "Modern building with sharp geometric lines",
  },
  {
    id: 3,
    title: "Silent Portrait",
    category: "portrait",
    src: "https://picsum.photos/seed/portrait1/800/600",
    srcLarge: "https://picsum.photos/seed/portrait1/1600/1200",
    alt: "Thoughtful portrait in natural light",
  },
  {
    id: 4,
    title: "Color Drift",
    category: "abstract",
    src: "https://picsum.photos/seed/abstract1/800/600",
    srcLarge: "https://picsum.photos/seed/abstract1/1600/1200",
    alt: "Abstract blend of colors and textures",
  },
  {
    id: 5,
    title: "Alpine Lake",
    category: "nature",
    src: "https://picsum.photos/seed/alpine/800/600",
    srcLarge: "https://picsum.photos/seed/alpine/1600/1200",
    alt: "Crystal-clear alpine lake surrounded by peaks",
  },
  {
    id: 6,
    title: "Glass Tower",
    category: "architecture",
    src: "https://picsum.photos/seed/glass/800/600",
    srcLarge: "https://picsum.photos/seed/glass/1600/1200",
    alt: "Reflective glass skyscraper against the sky",
  },
  {
    id: 7,
    title: "Golden Hour",
    category: "portrait",
    src: "https://picsum.photos/seed/golden/800/600",
    srcLarge: "https://picsum.photos/seed/golden/1600/1200",
    alt: "Portrait bathed in warm golden hour light",
  },
  {
    id: 8,
    title: "Fluid Forms",
    category: "abstract",
    src: "https://picsum.photos/seed/fluid/800/600",
    srcLarge: "https://picsum.photos/seed/fluid/1600/1200",
    alt: "Flowing abstract shapes and patterns",
  },
  {
    id: 9,
    title: "Coastal Dawn",
    category: "nature",
    src: "https://picsum.photos/seed/coast/800/600",
    srcLarge: "https://picsum.photos/seed/coast/1600/1200",
    alt: "Sunrise over a rugged coastline",
  },
  {
    id: 10,
    title: "Arched Passage",
    category: "architecture",
    src: "https://picsum.photos/seed/arched/800/600",
    srcLarge: "https://picsum.photos/seed/arched/1600/1200",
    alt: "Historic stone archway in soft light",
  },
  {
    id: 11,
    title: "Quiet Gaze",
    category: "portrait",
    src: "https://picsum.photos/seed/gaze/800/600",
    srcLarge: "https://picsum.photos/seed/gaze/1600/1200",
    alt: "Close-up portrait with a calm expression",
  },
  {
    id: 12,
    title: "Prism Light",
    category: "abstract",
    src: "https://picsum.photos/seed/prism/800/600",
    srcLarge: "https://picsum.photos/seed/prism/1600/1200",
    alt: "Refracted light creating prismatic colors",
  },
];

const CATEGORY_LABELS = {
  nature: "Nature",
  architecture: "Architecture",
  portrait: "Portrait",
  abstract: "Abstract",
};

// DOM references
const galleryGrid = document.getElementById("galleryGrid");
const galleryCount = document.getElementById("galleryCount");
const filterButtons = document.querySelectorAll(".filter-btn");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentFilter = "all";
let visibleImages = [...GALLERY_IMAGES];
let currentIndex = 0;

/**
 * Render gallery grid from visible images
 */
function renderGallery() {
  galleryGrid.innerHTML = "";

  visibleImages.forEach((image, index) => {
    const item = document.createElement("article");
    item.className = "gallery-item entering";
    item.style.animationDelay = `${index * 0.05}s`;
    item.dataset.index = String(index);
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", `View ${image.title}`);

    item.innerHTML = `
      <img
        src="${image.src}"
        alt="${image.alt}"
        loading="lazy"
        decoding="async"
        width="800"
        height="600"
      />
      <div class="gallery-overlay">
        <span class="gallery-item-title">${image.title}</span>
        <span class="gallery-item-category">${CATEGORY_LABELS[image.category]}</span>
      </div>
    `;

    item.addEventListener("click", () => openLightbox(index));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(index);
      }
    });

    galleryGrid.appendChild(item);
  });

  updateCount();
}

/**
 * Update the image count label
 */
function updateCount() {
  const count = visibleImages.length;
  const label = count === 1 ? "image" : "images";
  galleryCount.textContent = `Showing ${count} ${label}`;
}

/**
 * Filter images by category
 */
function setFilter(filter) {
  currentFilter = filter;

  filterButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === filter);
  });

  visibleImages =
    filter === "all"
      ? [...GALLERY_IMAGES]
      : GALLERY_IMAGES.filter((img) => img.category === filter);

  renderGallery();
}

/**
 * Open lightbox at given index
 */
function openLightbox(index) {
  currentIndex = index;
  updateLightboxContent();
  lightbox.showModal();
  lightboxClose.focus();
}

/**
 * Close lightbox
 */
function closeLightbox() {
  lightbox.close();
}

/**
 * Update lightbox image and metadata
 */
function updateLightboxContent() {
  const image = visibleImages[currentIndex];
  if (!image) return;

  lightboxImage.classList.add("loading");
  lightboxImage.src = image.srcLarge;
  lightboxImage.alt = image.alt;
  lightboxTitle.textContent = image.title;
  lightboxCategory.textContent = CATEGORY_LABELS[image.category];
  lightboxCounter.textContent = `${currentIndex + 1} / ${visibleImages.length}`;

  lightboxImage.onload = () => {
    lightboxImage.classList.remove("loading");
  };
}

/**
 * Navigate to previous image (wraps around)
 */
function showPrevious() {
  currentIndex =
    currentIndex === 0 ? visibleImages.length - 1 : currentIndex - 1;
  updateLightboxContent();
}

/**
 * Navigate to next image (wraps around)
 */
function showNext() {
  currentIndex =
    currentIndex === visibleImages.length - 1 ? 0 : currentIndex + 1;
  updateLightboxContent();
}

// Filter button listeners
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

// Lightbox controls
lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", showPrevious);
lightboxNext.addEventListener("click", showNext);

document.querySelectorAll("[data-close]").forEach((el) => {
  el.addEventListener("click", closeLightbox);
});

// Keyboard navigation inside lightbox
lightbox.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowLeft":
      e.preventDefault();
      showPrevious();
      break;
    case "ArrowRight":
      e.preventDefault();
      showNext();
      break;
    case "Escape":
      closeLightbox();
      break;
  }
});

// Prevent backdrop click from bubbling to dialog
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// Touch swipe support for mobile
let touchStartX = 0;

lightbox.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true }
);

lightbox.addEventListener(
  "touchend",
  (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        showNext();
      } else {
        showPrevious();
      }
    }
  },
  { passive: true }
);

// Initial render
renderGallery();
