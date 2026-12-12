// Recommendation engine. Pure functions, no DOM.
(function (global) {
  const catIndex = {};
  function indexCategories(groups) {
    groups.forEach(g => g.items.forEach(i => { catIndex[i.id] = { ...i, group: g }; }));
    return catIndex;
  }

  // Lookup order: item -> group
  function chainFor(catId) {
    const c = catIndex[catId];
    return c ? [catId, c.group.id] : [catId];
  }

  const PERIOD = { month: "/mo", statement: "/statement", txn: "/txn", year: "/yr" };
  const inr = n => "₹" + Math.round(n).toLocaleString("en-IN");
  const inr2 = n => "₹" + (Math.round(n * 100) / 100).toLocaleString("en-IN");

  function pctOf(card, rule) {
    if (rule.pct != null) return rule.pct;
    if (rule.earn != null) return (rule.earn / (rule.per || 100)) * (rule.pointValue ?? card.pointValue ?? 1) * 100;
    return 0;
  }
  function capValue(card, cap) {
    if (!cap) return null;
    if (cap.amount != null) return cap.amount;
    if (cap.points != null) return cap.points * (card.pointValue ?? 1);
    return null;
  }
  function capText(card, cap) {
    if (!cap) return "";
    const p = PERIOD[cap.period] || "";
    if (cap.points != null) return `cap ${cap.points.toLocaleString("en-IN")} pts${p}`;
    return `cap ${inr(cap.amount)}${p}`;
  }
  const matches = (rule, chain) => (rule.on || []).some(k => chain.includes(k));
  const inTxnRange = (r, amt) => amt == null || ((!r.minTxn || amt >= r.minTxn) && (!r.maxTxn || amt <= r.maxTxn));

  // Local date as YYYY-MM-DD, for rules with validFrom / validUntil
  function today() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  const active = r => { const t = today(); return (!r.validFrom || t >= r.validFrom) && (!r.validUntil || t <= r.validUntil); };

  function findRule(card, chain) {
    for (const key of chain) {
      const r = (card.rules || []).find(r => active(r) && (r.on || []).includes(key));
      if (r) return r;
    }
    return null;
  }

  // Evaluate one card for one category. amount is optional (null = rank on % only).
  function evaluate(card, catId, amount) {
    const chain = chainFor(catId);
    const rule = findRule(card, chain);
    const res = { card, lines: [], warnings: [], excluded: false, capped: false };

    let basePct = 0, baseValue = null;
    if (rule && rule.excluded) {
      res.excluded = true;
      res.lines.push(rule.note || "No rewards on this category");
    } else {
      const r = rule || { ...(card.base || { pct: 0 }), note: (card.base && card.base.note) || "Base rewards" };
      basePct = pctOf(card, r);
      let label = r.note || "";
      const unit = r.earn != null ? ` (${r.earn} pts/${inr(r.per || 100)} × ${inr2(r.pointValue ?? card.pointValue ?? 1)}/pt)` : "";
      const ct = capText(card, r.cap);
      res.lines.push(`${label ? label + " — " : ""}${fmtPct(basePct)}${unit}${ct ? " · " + ct : ""}`);

      if (amount != null) {
        if (!inTxnRange(r, amount)) {
          basePct = 0;
          res.warnings.push(`Needs txn ${r.minTxn ? "≥ " + inr(r.minTxn) : ""}${r.maxTxn ? " ≤ " + inr(r.maxTxn) : ""}`);
        }
        baseValue = (amount * basePct) / 100;
        const cv = capValue(card, r.cap);
        if (cv != null && baseValue > cv) { baseValue = cv; res.capped = true; res.warnings.push(`Reward capped at ${inr(cv)}`); }
      }
      res.hasCap = !!r.cap;
      res.capRoom = r.cap ? capValue(card, r.cap) : Infinity; // ₹ of reward available under the cap
    }

    // Extras (stack on top, even if base rewards are excluded — e.g. surcharge waiver)
    let extraPct = 0, extraValue = 0;
    (card.extras || []).forEach(x => {
      if (!active(x) || !matches(x, chain)) return;
      if (!inTxnRange(x, amount)) { res.warnings.push(`${x.label}: only on ${inr(x.minTxn || 0)}–${inr(x.maxTxn || Infinity)} txns`); return; }
      const p = pctOf(card, x);
      extraPct += p;
      res.lines.push(`+ ${x.label || "Extra"} — ${fmtPct(p)}${x.cap ? " · " + capText(card, x.cap) : ""}`);
      if (amount != null) {
        let v = (amount * p) / 100;
        const cv = capValue(card, x.cap);
        if (cv != null && v > cv) { v = cv; res.capped = true; }
        extraValue += v;
      }
    });

    if (amount != null) {
      res.value = (baseValue || 0) + extraValue;
      res.effectivePct = amount > 0 ? (res.value / amount) * 100 : basePct + extraPct;
    } else {
      res.value = null;
      res.effectivePct = basePct + extraPct;
    }
    return res;
  }

  function rank(cards, catId, amount) {
    const need = catIndex[catId] && catIndex[catId].requires;
    if (need) cards = cards.filter(c => c[need]);
    return cards
      .map(c => evaluate(c, catId, amount))
      .sort((a, b) =>
        b.effectivePct - a.effectivePct ||
        // Same return: prefer the card with more headroom (no cap first, then the bigger cap)
        (b.capRoom ?? 0) - (a.capRoom ?? 0) ||
        a.card.name.localeCompare(b.card.name));
  }

  function fmtPct(p) { return (Math.round(p * 100) / 100) + "%"; }

  global.Engine = { indexCategories, evaluate, rank, fmtPct, inr, inr2 };
})(window);
