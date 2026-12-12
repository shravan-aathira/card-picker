(function () {
  const { indexCategories, rank, fmtPct, inr } = Engine;
  const groups = window.CATEGORY_GROUPS;
  const allCards = window.CARDS || [];
  const catIndex = indexCategories(groups);

  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // localStorage can be unavailable (private mode, sandboxed frames): never let it break the app
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };

  // Whose cards to use: "Both" or one person. Saved per phone.
  const people = [...new Set(allCards.flatMap(c => c.holders || []))];
  const profiles = people.length > 1 ? ["Both", ...people] : [];
  let profile = store.get("cp.profile");
  if (!profiles.includes(profile)) profile = "Both";
  const myCards = () => profile === "Both" ? allCards : allCards.filter(c => (c.holders || []).includes(profile));
  const ownerLabel = c => {
    const h = c.holders || [];
    if (profile !== "Both" || !h.length) return "";
    return h.length === people.length ? "Both" : h.join(" & ");
  };

  const state = {
    group: store.get("cp.group") || groups[0].id,
    cat: store.get("cp.cat"),
    query: "",
    amount: null,
  };
  if (!groups.some(g => g.id === state.group)) state.group = groups[0].id;
  if (state.cat && !catIndex[state.cat]) state.cat = null;

  if (window.CARDS_ARE_SAMPLE) $("#sampleBanner").hidden = false;

  function renderGroups() {
    $("#groups").innerHTML = groups.map(g =>
      `<button class="group ${!state.query && g.id === state.group ? "on" : ""}" data-group="${g.id}">
         <span>${g.icon}</span>${esc(g.name)}</button>`).join("");
  }

  function renderPills() {
    let items;
    if (state.query) {
      const q = state.query.toLowerCase();
      items = Object.values(catIndex).filter(c =>
        [c.name, c.hint || "", c.group.name].join(" ").toLowerCase().includes(q));
    } else {
      items = groups.find(g => g.id === state.group).items.map(i => catIndex[i.id]);
    }
    $("#pills").innerHTML = items.length
      ? items.map(c => `<button class="pill ${c.id === state.cat ? "on" : ""}" data-cat="${c.id}">
          ${esc(c.name)}${c.hint ? `<small>${esc(c.hint)}</small>` : ""}</button>`).join("")
      : `<p class="empty">No matching spend category.</p>`;
  }

  function cardTile(r, label) {
    const c = r.card;
    const [a, b] = c.colors || ["#333", "#555"];
    const value = r.value != null ? `<div class="value">≈ ${inr(r.value)} back</div>` : "";
    return `
      <article class="rec ${label.toLowerCase()}">
        <div class="tag">${label}${ownerLabel(c) ? `<span class="owner">${esc(ownerLabel(c))}</span>` : ""}</div>
        <div class="tile${c.image ? " has-img" : ""}" style="background:linear-gradient(135deg,${a},${b})">
          ${c.image ? `<img src="${esc(c.image)}" alt="${esc(c.name)}" onerror="this.parentNode.classList.remove('has-img');this.remove()">` : ""}
          <div class="bank">${esc(c.bank || "")}</div>
          <div class="cname">${esc(c.name)}</div>
        </div>
        ${c.image ? `<div class="cardname">${esc(c.name)}</div>` : ""}
        <div class="stats">
          <div class="pct">${fmtPct(r.effectivePct)}<span> effective return</span></div>
          ${value}
        </div>
        <details class="more">
          <summary>Details</summary>
          <ul class="why">${r.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul>
          ${r.warnings.length ? `<ul class="warn">${r.warnings.map(w => `<li>⚠︎ ${esc(w)}</li>`).join("")}</ul>` : ""}
          ${(c.notes || []).length ? `<ul class="notes">
            ${(c.notes || []).map(n => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
        </details>
      </article>`;
  }

  function renderResult() {
    const el = $("#result");
    if (!state.cat) { el.innerHTML = `<p class="placeholder">Select a spend category above.</p>`; return; }
    const cards = myCards();
    if (!allCards.length) { el.innerHTML = `<p class="placeholder">No cards set up yet. Add them in data/cards.js.</p>`; return; }
    if (!cards.length) { el.innerHTML = `<p class="placeholder">No cards for ${esc(profile)}.</p>`; return; }

    const cat = catIndex[state.cat];
    const ranked = rank(cards, state.cat, state.amount);
    const [primary, secondary, ...rest] = ranked;
    const nothing = primary.effectivePct <= 0;

    el.innerHTML = `
      <h2>${cat.group.icon} ${esc(cat.name)}${state.amount ? ` · ${inr(state.amount)}` : ""}</h2>
      ${nothing ? `<p class="placeholder">None of your cards earn rewards on this spend.</p>` : ""}
      ${nothing ? "" : cardTile(primary, "Primary")}
      ${secondary && !nothing && secondary.effectivePct > 0 ? cardTile(secondary, "Secondary") : ""}
      ${rest.length ? `<details class="others"><summary>Other cards (${rest.length})</summary>
        <ul>${rest.map(r => `<li><span>${esc(r.card.name)}${ownerLabel(r.card) ? `<small>${esc(ownerLabel(r.card))}</small>` : ""}</span><b>${fmtPct(r.effectivePct)}</b></li>`).join("")}</ul>
      </details>` : ""}
      ${ranked.some(r => r.hasCap) && !state.amount ? `<p class="hint">Add an amount to see exact ₹ back.</p>` : ""}`;
  }

  function renderProfiles() {
    const el = $("#profiles");
    el.hidden = !profiles.length;
    el.innerHTML = profiles.map(p =>
      `<button role="radio" aria-checked="${p === profile}" class="${p === profile ? "on" : ""}" data-profile="${esc(p)}">${esc(p)}</button>`).join("");
  }

  function renderAll() { renderProfiles(); renderGroups(); renderPills(); renderResult(); }

  $("#groups").addEventListener("click", e => {
    const b = e.target.closest("[data-group]"); if (!b) return;
    state.group = b.dataset.group; state.query = ""; $("#search").value = "";
    store.set("cp.group", state.group);
    // New group: clear the previous spend so its recommendation doesn't linger
    if (state.cat && catIndex[state.cat].group.id !== state.group) { state.cat = null; store.set("cp.cat", ""); }
    renderAll();
    b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  });
  $("#pills").addEventListener("click", e => {
    const b = e.target.closest("[data-cat]"); if (!b) return;
    state.cat = b.dataset.cat;
    state.group = catIndex[state.cat].group.id;
    store.set("cp.cat", state.cat);
    store.set("cp.group", state.group);
    renderPills(); renderResult();
    $("#result").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#search").addEventListener("input", e => { state.query = e.target.value.trim(); renderGroups(); renderPills(); });
  $("#amount").addEventListener("input", e => {
    const v = parseFloat(e.target.value);
    state.amount = isFinite(v) && v > 0 ? v : null;
    renderResult();
  });

  $("#profiles").addEventListener("click", e => {
    const b = e.target.closest("[data-profile]"); if (!b) return;
    profile = b.dataset.profile; store.set("cp.profile", profile);
    renderProfiles(); renderResult();
  });

  renderAll();

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
