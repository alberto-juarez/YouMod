/* ─── Artwork Data ────────────────────────────────────────
   Add your paintings here. Drop the image file into images/works/
   then add a new entry to this array.
──────────────────────────────────────────────────────────── */
const works = [
  {
    title: "Morning Still",
    year: 2024,
    file: "morning-still.jpg",
    medium: "Oil on canvas",
    size: "24 × 30 in",
  },
  {
    title: "Late Afternoon",
    year: 2024,
    file: "late-afternoon.jpg",
    medium: "Oil on linen",
    size: "18 × 24 in",
  },
  {
    title: "Figure Study I",
    year: 2023,
    file: "figure-study-1.jpg",
    medium: "Charcoal on paper",
    size: "16 × 20 in",
  },
  {
    title: "Coastal Fog",
    year: 2023,
    file: "coastal-fog.jpg",
    medium: "Oil on panel",
    size: "12 × 16 in",
  },
  {
    title: "Interior with Window",
    year: 2023,
    file: "interior-window.jpg",
    medium: "Oil on canvas",
    size: "30 × 40 in",
  },
  {
    title: "Garden, Summer",
    year: 2022,
    file: "garden-summer.jpg",
    medium: "Oil on linen",
    size: "20 × 24 in",
  },
];

/* ─── Gallery Render ────────────────────────────────────── */
function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  grid.innerHTML = "";

  works.forEach((work, i) => {
    const item = document.createElement("div");
    item.className = "gallery-item";
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.setAttribute("aria-label", `${work.title}, ${work.year}`);

    const img = document.createElement("img");
    img.src = `images/works/${work.file}`;
    img.alt = `${work.title} — ${work.medium}, ${work.year}`;
    img.loading = "lazy";

    img.onerror = () => {
      item.classList.add("placeholder");
      item.innerHTML = `<span>${work.title}</span>`;
      item.onclick = null;
      item.onkeydown = null;
    };

    const info = document.createElement("div");
    info.className = "gallery-item-info";
    info.innerHTML = `
      <div class="gallery-item-title">${work.title}</div>
      <div class="gallery-item-meta">${work.year} &nbsp;·&nbsp; ${work.medium}</div>
    `;

    item.appendChild(img);
    item.appendChild(info);

    item.addEventListener("click", () => openLightbox(i));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(i);
      }
    });

    grid.appendChild(item);
  });
}

/* ─── Lightbox ──────────────────────────────────────────── */
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  const lb = document.getElementById("lightbox");
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
  lb.querySelector(".lightbox-close").focus();
}

function closeLightbox() {
  const lb = document.getElementById("lightbox");
  lb.classList.remove("open");
  document.body.style.overflow = "";
}

function updateLightbox() {
  const work = works[currentIndex];
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const meta = document.getElementById("lightbox-meta");

  img.src = `images/works/${work.file}`;
  img.alt = `${work.title} — ${work.medium}, ${work.year}`;
  title.textContent = work.title;
  meta.textContent = `${work.year}  ·  ${work.medium}  ·  ${work.size}`;
}

function prevWork() {
  currentIndex = (currentIndex - 1 + works.length) % works.length;
  updateLightbox();
}

function nextWork() {
  currentIndex = (currentIndex + 1) % works.length;
  updateLightbox();
}

function initLightbox() {
  const lb = document.getElementById("lightbox");
  if (!lb) return;

  lb.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lb.querySelector(".lightbox-prev").addEventListener("click", (e) => {
    e.stopPropagation();
    prevWork();
  });
  lb.querySelector(".lightbox-next").addEventListener("click", (e) => {
    e.stopPropagation();
    nextWork();
  });

  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") prevWork();
    if (e.key === "ArrowRight") nextWork();
  });
}

/* ─── Mobile Nav ────────────────────────────────────────── */
function initMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  });

  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", false);
    });
  });
}

/* ─── Init ──────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  renderGallery();
  initLightbox();
  initMobileNav();
});
