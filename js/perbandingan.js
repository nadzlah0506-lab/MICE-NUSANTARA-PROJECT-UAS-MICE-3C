document.addEventListener("DOMContentLoaded", () => {
  const destinations = Array.isArray(window.MICE_DESTINATIONS) ? window.MICE_DESTINATIONS : [];
  const select1 = document.getElementById("selectDest1");
  const select2 = document.getElementById("selectDest2");
  const warningEl = document.getElementById("sameDestWarning");
  const desktopBody = document.getElementById("desktopCompareBody");
  const mobileTable1Body = document.getElementById("mobileTable1Body");
  const mobileTable2Body = document.getElementById("mobileTable2Body");
  const resultsRegion = document.getElementById("resultsRegion");

  if (!select1 || !select2 || destinations.length === 0) return;

  const ICONS = {
    star: `<svg class="criteria-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2l2.9 6.26 6.9.86-5.08 4.78 1.32 6.84L12 17.56l-6.04 3.38 1.32-6.84L2.2 9.32l6.9-.86L12 2.2z"/></svg>`,
    planner: `<svg class="criteria-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm0 5v11h16V8H4zm3 2h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm-8 4h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2z"/></svg>`,
    transport: `<svg class="criteria-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 4a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v5.5a2.5 2.5 0 0 1-1.2 2.13L13 12v2h-2v-2H6v2H4v-2l-.8-.37A2.5 2.5 0 0 1 2 9.5V4a2 2 0 0 1 2-2zm1 2v3h7V6H5zm0 5.5a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm5 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0zM14 13h6a2 2 0 0 1 2 2v5h-1.5v1.5h-1.5V20h-5v1.5H12.5V20H11v-5a2 2 0 0 1 2-2zm.5 2v2h5v-2h-5z"/></svg>`
  };

  function populateSelect(selectEl, defaultId) {
    selectEl.innerHTML = "";
    destinations.forEach((dest) => {
      const opt = document.createElement("option");
      opt.value = dest.id;
      opt.textContent = dest.name;
      if (dest.id === defaultId) opt.selected = true;
      selectEl.appendChild(opt);
    });
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function renderSummaryCell(dest) {
    const name = escapeHtml(dest.name || "Data belum tersedia");
    const loc = escapeHtml(dest.location || "Data belum tersedia");
    const desc = escapeHtml(dest.shortDesc || "Data belum tersedia");
    return `
      <div class="dest-cell-summary">
        <img src="${escapeHtml(dest.image)}" alt="${name}" class="dest-cell-img">
        <div class="dest-cell-name">${name}</div>
        <div class="dest-cell-location">${loc}</div>
        <p class="dest-cell-desc">${desc}</p>
      </div>
    `;
  }

  function renderTextCell(title, body) {
    const t = title || "Data belum tersedia";
    const b = body || "Data belum tersedia";
    if (t === "Data belum tersedia" && b === "Data belum tersedia") {
      return `<p class="cell-body">Data belum tersedia</p>`;
    }
    return `
      <div class="cell-heading">${escapeHtml(t)}</div>
      <p class="cell-body">${escapeHtml(b)}</p>
    `;
  }

  function renderAccessCell(dest) {
    const title = dest.accessTitle || "Data belum tersedia";
    const html = dest.accessHtml || "<p class=\"mb-0\">Data belum tersedia</p>";
    if (title === "Data belum tersedia") {
      return `<div class="cell-body">Data belum tersedia</div>`;
    }
    return `
      <div class="cell-heading">${escapeHtml(title)}</div>
      <div class="cell-body">${html}</div>
    `;
  }

  function renderDesktopTable(d1, d2) {
    if (!desktopBody) return;
    desktopBody.innerHTML = `
      <tr>
        <th scope="row">Destinasi &amp; Lokasi</th>
        <td>${renderSummaryCell(d1)}</td>
        <td>${renderSummaryCell(d2)}</td>
      </tr>
      <tr>
        <th scope="row">
          <div class="criteria-item">${ICONS.star}<span>Daya Tarik Wisata</span></div>
        </th>
        <td>${renderTextCell(d1.appealTitle, d1.appealBody)}</td>
        <td>${renderTextCell(d2.appealTitle, d2.appealBody)}</td>
      </tr>
      <tr>
        <th scope="row">
          <div class="criteria-item">${ICONS.planner}<span>Aktivitas Perjalanan Insentif</span></div>
        </th>
        <td>${renderTextCell(d1.activityTitle, d1.activityBody)}</td>
        <td>${renderTextCell(d2.activityTitle, d2.activityBody)}</td>
      </tr>
      <tr>
        <th scope="row">
          <div class="criteria-item">${ICONS.transport}<span>Aksesibilitas</span></div>
        </th>
        <td>${renderAccessCell(d1)}</td>
        <td>${renderAccessCell(d2)}</td>
      </tr>
    `;
  }

  function renderMobileTable(tbody, dest) {
    if (!tbody) return;
    tbody.innerHTML = `
      <tr>
        <th scope="row">Destinasi &amp; Lokasi</th>
        <td>${renderSummaryCell(dest)}</td>
      </tr>
      <tr>
        <th scope="row">
          <div class="criteria-item">${ICONS.star}<span>Daya Tarik Wisata</span></div>
        </th>
        <td>${renderTextCell(dest.appealTitle, dest.appealBody)}</td>
      </tr>
      <tr>
        <th scope="row">
          <div class="criteria-item">${ICONS.planner}<span>Aktivitas Perjalanan Insentif</span></div>
        </th>
        <td>${renderTextCell(dest.activityTitle, dest.activityBody)}</td>
      </tr>
      <tr>
        <th scope="row">
          <div class="criteria-item">${ICONS.transport}<span>Aksesibilitas</span></div>
        </th>
        <td>${renderAccessCell(dest)}</td>
      </tr>
    `;
  }

  function updateComparison() {
    const id1 = select1.value;
    const id2 = select2.value;

    const isSame = id1 === id2;
    if (warningEl) {
      warningEl.hidden = !isSame;
    }
    if (resultsRegion) {
      resultsRegion.hidden = isSame;
    }
    if (isSame) return;

    const d1 = destinations.find((d) => d.id === id1) || destinations[4];
    const d2 = destinations.find((d) => d.id === id2) || destinations[7];

    renderDesktopTable(d1, d2);
    renderMobileTable(mobileTable1Body, d1);
    renderMobileTable(mobileTable2Body, d2);
  }

  const params = new URLSearchParams(window.location.search);
  const paramDest1 = params.get("dest1");
  const initial1 = destinations.some((d) => d.id === paramDest1) ? paramDest1 : "borobudur";
  const initial2 = initial1 === "labuan-bajo" ? "borobudur" : "labuan-bajo";

  populateSelect(select1, initial1);
  populateSelect(select2, initial2);

  select1.addEventListener("change", updateComparison);
  select2.addEventListener("change", updateComparison);

  updateComparison();
});
