(() => {
  const grid = document.getElementById("apps-grid");
  const countEl = document.getElementById("app-count");

  if (!grid || !Array.isArray(APPS)) {
    return;
  }

  if (countEl) {
    countEl.textContent = `全${APPS.length}件`;
  }

  const fragment = document.createDocumentFragment();

  APPS.forEach((app) => {
    const card = document.createElement("a");
    card.className = "app-card";
    card.href = app.url;
    card.setAttribute("aria-label", `${app.name} を開く`);

    const topRow = document.createElement("div");
    topRow.className = "card-top";

    const iconWrap = document.createElement("span");
    iconWrap.className = "card-icon";
    iconWrap.setAttribute("aria-hidden", "true");
    iconWrap.textContent = app.icon || "📘";
    topRow.appendChild(iconWrap);

    if (app.tag) {
      const tag = document.createElement("span");
      tag.className = "card-tag";
      tag.textContent = app.tag;
      topRow.appendChild(tag);
    }

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = app.name;

    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = app.description;

    const action = document.createElement("div");
    action.className = "card-action";
    action.innerHTML = `
      <span class="action-label">アプリを開く</span>
      <span class="action-arrow" aria-hidden="true">→</span>
    `;

    card.appendChild(topRow);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(action);

    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
})();
