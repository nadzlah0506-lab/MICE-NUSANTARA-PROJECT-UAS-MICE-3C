document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchDestinasi");
  const filterItems = document.querySelectorAll("[data-region-filter]");
  const filterBtnLabel = document.getElementById("filterBtnLabel");
  const cards = document.querySelectorAll(".dest-col");
  const emptyMsg = document.getElementById("emptyStateMsg");

  const modalEl = document.getElementById("destDetailModal");
  const detailModal = modalEl ? new bootstrap.Modal(modalEl) : null;
  const destinations = Array.isArray(window.MICE_DESTINATIONS) ? window.MICE_DESTINATIONS : [];

  let activeRegion = "all";

  function applyFilters() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
    let visibleCount = 0;

    cards.forEach((col) => {
      const name = (col.getAttribute("data-name") || "").toLowerCase();
      const region = col.getAttribute("data-region") || "";

      const matchesName = !query || name.includes(query);
      const matchesRegion = activeRegion === "all" || region === activeRegion;

      if (matchesName && matchesRegion) {
        col.hidden = false;
        visibleCount++;
      } else {
        col.hidden = true;
      }
    });

    if (emptyMsg) {
      emptyMsg.hidden = visibleCount > 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  filterItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRegion = btn.getAttribute("data-region-filter") || "all";

      filterItems.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");

      if (filterBtnLabel) {
        filterBtnLabel.textContent = activeRegion === "all" ? "Filter" : btn.textContent.trim();
      }

      applyFilters();
    });
  });

  function openDestinationModal(destId) {
    if (!detailModal) return;
    const item = destinations.find((d) => d.id === destId);
    if (!item) return;

    const titleEl = document.getElementById("destDetailModalLabel");
    const imgEl = document.getElementById("modalDestImg");
    const locEl = document.getElementById("modalDestLocation");
    const descEl = document.getElementById("modalDestDesc");
    const appealEl = document.getElementById("modalDestAppeal");
    const activityEl = document.getElementById("modalDestActivity");
    const accessEl = document.getElementById("modalDestAccess");
    const compareEl = document.getElementById("modalCompareLink");

    if (titleEl) titleEl.textContent = item.name;
    if (imgEl) {
      imgEl.src = item.image;
      imgEl.alt = item.name;
    }
    if (locEl) locEl.textContent = item.location || "Data belum tersedia";
    if (descEl) descEl.textContent = item.shortDesc || "Data belum tersedia";
    if (appealEl) {
      appealEl.textContent =
        item.appealTitle === "Data belum tersedia"
          ? "Data belum tersedia"
          : `${item.appealTitle} — ${item.appealBody}`;
    }
    if (activityEl) {
      activityEl.textContent =
        item.activityTitle === "Data belum tersedia"
          ? "Data belum tersedia"
          : `${item.activityTitle} — ${item.activityBody}`;
    }
    if (accessEl) {
      accessEl.innerHTML = item.accessHtml || "Data belum tersedia";
    }
    if (compareEl) {
      compareEl.href = `perbandingan.html?dest1=${encodeURIComponent(item.id)}`;
    }

    detailModal.show();
  }

  document.querySelectorAll(".dest-detail-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      const destId = link.getAttribute("data-dest-id");
      if (!destId) return;
      e.preventDefault();
      if (window.location.hash !== `#${destId}`) {
        history.replaceState(null, "", `#${destId}`);
      }
      openDestinationModal(destId);
    });
  });

  function checkHash() {
    const hashId = window.location.hash.replace(/^#/, "").trim();
    if (hashId && destinations.some((d) => d.id === hashId)) {
      openDestinationModal(hashId);
    }
  }

  window.addEventListener("hashchange", checkHash);
  checkHash();
});
