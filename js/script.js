/* ==========================================================================
   MOUNTARA JOURNEY - MAIN UI & INTERACTION SCRIPT
   ========================================================================== */

// 1. Theme Management (Dark Mode default, tersimpan di localStorage)
(function initThemeImmediate() {
  const savedTheme = localStorage.getItem("mountara_theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
})();

function hidePageLoader() {
  const loader = document.getElementById("page-loader");
  if (loader) {
    loader.classList.add("hidden");
  }
}

function updateThemeIcons(theme) {
  const buttons = document.querySelectorAll(".theme-toggle");
  const sunIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
  const moonIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;

  buttons.forEach((btn) => {
    btn.innerHTML = theme === "dark" ? sunIcon : moonIcon;
    btn.setAttribute(
      "aria-label",
      theme === "dark" ? "Aktifkan Light Mode" : "Aktifkan Dark Mode"
    );
    btn.title = theme === "dark" ? "Beralih ke Light Mode" : "Beralih ke Dark Mode";
  });
}

function setupThemeToggle() {
  const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
  updateThemeIcons(currentTheme);

  document.querySelectorAll(".theme-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("mountara_theme", next);
      updateThemeIcons(next);
    });
  });
}

// 2. Navbar, Hamburger & Scroll Controls
function setupNavigation() {
  const navbar = document.querySelector(".navbar");
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const backToTop = document.getElementById("back-to-top");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("open");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navMenu.classList.remove("open"));
    });
  }

  window.addEventListener("scroll", () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 30);
    }
    if (backToTop) {
      backToTop.classList.toggle("visible", window.scrollY > 360);
    }
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

// 3. Setup WhatsApp Links & Contact Placeholders
function setupGlobalWhatsApp() {
  const cleanPhone = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
  const defaultWaText = encodeURIComponent(
    "Halo Mountara Journey, saya ingin berkonsultasi mengenai perjalanan pendakian / wisata alam."
  );
  const waHref = `https://wa.me/${cleanPhone}?text=${defaultWaText}`;

  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    el.setAttribute("href", waHref);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll("[data-config-wa]").forEach((el) => {
    el.textContent = SITE_CONFIG.whatsappDisplay;
  });
  document.querySelectorAll("[data-config-ig]").forEach((el) => {
    el.textContent = SITE_CONFIG.instagramHandle;
  });
  document.querySelectorAll("[data-config-email]").forEach((el) => {
    el.textContent = SITE_CONFIG.email;
  });
  document.querySelectorAll("[data-config-hours]").forEach((el) => {
    el.textContent = SITE_CONFIG.operationalHours;
  });
}

// Toggle rincian Include, Exclude & Rundown langsung di card
function toggleCardBreakdown(id) {
  const box = document.getElementById(`breakdown-${id}`);
  if (!box) return;
  box.style.display = box.style.display === "none" ? "block" : "none";
}

// 4. Render Card Destinasi
function createTripCardHTML(trip) {
  const slotClass = trip.isOpen ? "slot-open" : "slot-soon";
  const includeItems = trip.included.map((item) => `<li>${item}</li>`).join("");
  const excludeItems = trip.excluded.map((item) => `<li>${item}</li>`).join("");
  const rundownItems = trip.itinerary
    .map((item) => `<li><strong>${item.day}:</strong> ${item.detail}</li>`)
    .join("");

  return `
    <article class="trip-card">
      <div class="trip-card-media">
        <img src="${trip.image}" alt="${trip.name}" loading="lazy">
        <span class="trip-badge-category">${trip.category}</span>
        <span class="trip-badge-slot ${slotClass}">${trip.slotStatus}</span>
      </div>
      <div class="trip-card-body">
        <div class="trip-location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${trip.location}
        </div>
        <h3 class="trip-title">${trip.name}</h3>
        <div class="trip-meta">
          <div class="trip-meta-row">
            <span>Ketinggian</span>
            <span>${trip.elevation}</span>
          </div>
          <div class="trip-meta-row">
            <span>Jalur</span>
            <span>${trip.trail || "-"}</span>
          </div>
          <div class="trip-meta-row">
            <span>Kesulitan</span>
            <span>${trip.difficulty || "-"}</span>
          </div>
          <div class="trip-meta-row">
            <span>Durasi</span>
            <span>${trip.duration}</span>
          </div>
          <div class="trip-meta-row">
            <span>Jadwal</span>
            <span>${trip.schedule}</span>
          </div>
        </div>
        <div class="trip-price-box">
          <span class="trip-price-label">Harga Referensi</span>
          <span class="trip-price-value" style="color:var(--brand-orange);">${trip.price}</span>
        </div>

        <button type="button" class="btn btn-outline btn-sm btn-block" style="margin-bottom:0.65rem;" onclick="toggleCardBreakdown('${trip.id}')">
          Lihat Include, Exclude & Rundown
        </button>

        <div id="breakdown-${trip.id}" style="display:none; font-size:0.83rem; color:var(--text-secondary); background:var(--bg-secondary); padding:0.9rem; border-radius:var(--radius-sm); margin-bottom:0.85rem; border:1px solid var(--border-color);">
          <p style="margin-bottom:0.6rem;"><strong>Meeting Point:</strong> ${trip.meetingPoint}</p>
          <p style="margin-bottom:0.75rem;">${trip.description}</p>

          <strong style="color:var(--brand-orange); display:block; margin-bottom:0.3rem;">INCLUDE</strong>
          <ul class="check-list" style="margin-bottom:0.75rem;">${includeItems}</ul>

          <strong style="color:var(--brand-orange); display:block; margin-bottom:0.3rem;">EXCLUDE</strong>
          <ul class="check-list" style="margin-bottom:0.75rem;">${excludeItems}</ul>

          <strong style="color:var(--brand-orange); display:block; margin-bottom:0.3rem;">RUNDOWN PERJALANAN</strong>
          <ul class="check-list">${rundownItems}</ul>
        </div>

        <div class="trip-card-actions">
          <a href="detail-trip.html?id=${trip.id}" class="btn btn-outline btn-sm">Lihat Detail</a>
          <a href="open-trip.html?daftar=${trip.id}#form-pendaftaran" class="btn btn-primary btn-sm">Daftar Trip</a>
        </div>
      </div>
    </article>
  `;
}

// 5. Render Rekomendasi di Beranda
function renderFeaturedTrips() {
  const container = document.getElementById("featured-trips-grid");
  if (!container) return;

  const featured = TRIPS_DATA.filter((t) => t.featured).slice(0, 3);
  container.innerHTML = featured.map(createTripCardHTML).join("");
}

// 6. Render Halaman Open Trip & Destinasi dengan Filter + Pencarian
function setupTripCatalog() {
  const catalogContainer = document.getElementById("trips-catalog-container");
  const searchInput = document.getElementById("trip-search-input");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const emptyState = document.getElementById("trips-empty-state");

  if (!catalogContainer) return;

  let activeCategory = "ALL";
  let searchQuery = "";

  const urlParams = new URLSearchParams(window.location.search);
  const paramCat = urlParams.get("kategori");
  if (paramCat) {
    activeCategory = paramCat;
    filterButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.category === activeCategory);
    });
  }

  function renderCatalog() {
    const filtered = TRIPS_DATA.filter((trip) => {
      const matchCategory = activeCategory === "ALL" || trip.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchSearch =
        trip.name.toLowerCase().includes(q) ||
        trip.location.toLowerCase().includes(q) ||
        trip.category.toLowerCase().includes(q) ||
        (trip.trail && trip.trail.toLowerCase().includes(q));
      return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
      catalogContainer.innerHTML = "";
      if (emptyState) emptyState.style.display = "block";
      return;
    }

    if (emptyState) emptyState.style.display = "none";

    if (activeCategory === "ALL" && searchQuery.trim() === "") {
      const categories = ["Pendakian Reguler", "One Day Trip", "Overland Trip"];
      let html = "";
      categories.forEach((cat) => {
        const items = filtered.filter((t) => t.category === cat);
        if (items.length > 0) {
          html += `
            <div style="margin-bottom: 3.5rem;">
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:1.5rem; border-bottom:1px solid var(--border-color); padding-bottom:0.75rem;">
                <h2 style="font-size:1.5rem;">${cat}</h2>
                <span style="font-size:0.85rem; color:var(--text-muted);">${items.length} Destinasi</span>
              </div>
              <div class="grid-3">
                ${items.map(createTripCardHTML).join("")}
              </div>
            </div>
          `;
        }
      });
      catalogContainer.innerHTML = html;
    } else {
      catalogContainer.innerHTML = `
        <div class="grid-3">
          ${filtered.map(createTripCardHTML).join("")}
        </div>
      `;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderCatalog();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderCatalog();
    });
  }

  renderCatalog();
}

// 7. Render Halaman Detail Trip
function renderTripDetail() {
  const detailContainer = document.getElementById("trip-detail-root");
  if (!detailContainer) return;

  const params = new URLSearchParams(window.location.search);
  const tripId = params.get("id") || "prau";
  const trip = TRIPS_DATA.find((t) => t.id === tripId) || TRIPS_DATA[0];

  document.title = `${trip.name} — Mountara Journey`;

  detailContainer.innerHTML = `
    <div style="margin-bottom: 1.5rem;">
      <a href="open-trip.html" style="font-size:0.9rem; color:var(--text-secondary);">← Kembali ke Daftar Trip</a>
    </div>

    <div style="margin-bottom: 1.5rem;">
      <span class="page-tag">${trip.category} • ${trip.elevation} • ${trip.difficulty || ""}</span>
      <h1 style="font-size: clamp(2rem, 4vw, 2.85rem); margin-bottom: 0.4rem;">${trip.name}</h1>
      <p style="color: var(--text-secondary);">${trip.location}</p>
    </div>

    <img src="${trip.image}" alt="${trip.name}" class="detail-hero-img">

    <div class="detail-layout">
      <div>
        <div class="detail-block">
          <h3>Gambaran Pengalaman Perjalanan</h3>
          <p style="color: var(--text-secondary); line-height: 1.8;">${trip.description}</p>
        </div>

        <div class="detail-block">
          <h3>Rundown Perjalanan</h3>
          ${trip.itinerary
            .map(
              (item) => `
            <div class="itinerary-item">
              <div class="itinerary-day">${item.day}</div>
              <p style="color: var(--text-secondary); font-size: 0.94rem;">${item.detail}</p>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="grid-2 detail-block">
          <div class="card">
            <h3 style="font-size:1.12rem; margin-bottom:1rem; color:var(--brand-orange);">INCLUDE</h3>
            <ul class="check-list">
              ${trip.included.map((i) => `<li>${i}</li>`).join("")}
            </ul>
          </div>
          <div class="card">
            <h3 style="font-size:1.12rem; margin-bottom:1rem;">EXCLUDE</h3>
            <ul class="check-list">
              ${trip.excluded.map((i) => `<li>${i}</li>`).join("")}
            </ul>
          </div>
        </div>

        <div class="detail-block">
          <h3>Persyaratan Peserta</h3>
          <ul class="check-list">
            ${trip.requirements.map((r) => `<li>${r}</li>`).join("")}
          </ul>
        </div>

        <div class="detail-block">
          <h3>Perlengkapan yang Wajib Dibawa</h3>
          <ul class="check-list">
            ${trip.gear.map((g) => `<li>${g}</li>`).join("")}
          </ul>
        </div>
      </div>

      <aside class="detail-sidebar">
        <span class="trip-badge-slot ${trip.isOpen ? "slot-open" : "slot-soon"}" style="position:static; display:inline-block; margin-bottom:1rem;">
          Status: ${trip.slotStatus}
        </span>
        <h3 style="font-size:1.25rem; margin-bottom:1.25rem;">Ringkasan Trip</h3>

        <div class="trip-meta" style="margin-bottom:1.5rem;">
          <div class="trip-meta-row">
            <span>Lokasi</span>
            <span>${trip.location}</span>
          </div>
          <div class="trip-meta-row">
            <span>Jalur</span>
            <span>${trip.trail || "-"}</span>
          </div>
          <div class="trip-meta-row">
            <span>Ketinggian</span>
            <span>${trip.elevation}</span>
          </div>
          <div class="trip-meta-row">
            <span>Kesulitan</span>
            <span>${trip.difficulty || "-"}</span>
          </div>
          <div class="trip-meta-row">
            <span>Meeting Point</span>
            <span>${trip.meetingPoint}</span>
          </div>
          <div class="trip-meta-row">
            <span>Jadwal</span>
            <span>${trip.schedule}</span>
          </div>
          <div class="trip-meta-row">
            <span>Durasi</span>
            <span>${trip.duration}</span>
          </div>
          <div class="trip-meta-row">
            <span>Harga Referensi</span>
            <span style="color:var(--brand-orange);">${trip.price}</span>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          <a href="open-trip.html?daftar=${trip.id}#form-pendaftaran" class="btn btn-primary btn-block">Daftar Sekarang</a>
          <a href="private-trip.html" class="btn btn-outline btn-block">Ajukan Private Trip</a>
        </div>
      </aside>
    </div>
  `;
}

// 8. Hilangkan Page Loader secara aman
window.addEventListener("load", () => {
  setTimeout(hidePageLoader, 200);
});
setTimeout(hidePageLoader, 1200);

document.addEventListener("DOMContentLoaded", () => {
  setupThemeToggle();
  setupNavigation();
  setupGlobalWhatsApp();
  renderFeaturedTrips();
  setupTripCatalog();
  renderTripDetail();
});