/** Accessible drag, click, and keyboard ranking board. Dependencies are supplied by the host app. */
export function createRankBoard({ list, pool, positions, dragType, onChange, teams, t, teamCode, element, draggable, dropTarget }) {
  let selection = null;
  let conflicts = new Set();

  function select(position) {
    selection = position === selection ? null : position;
    for (const choice of [...list.querySelectorAll("[data-rank]"), ...pool.querySelectorAll("[data-rank]")]) {
      choice.setAttribute("aria-pressed", String(selection !== null && String(selection) === choice.dataset.rank));
    }
  }

  function move(code, position) {
    selection = null;
    const source = positions.indexOf(code);
    if (source >= 0) positions[source] = position >= 0 ? positions[position] : null;
    if (position >= 0) positions[position] = code;
    if (onChange) onChange();
    else render();
    const focus = position < 0 ? pool.querySelector(`[data-rank="${source}"]`)
      : list.querySelector(`[data-team="${code}"]`);
    focus?.focus({ preventScroll: true });
  }

  function render(nextConflicts = conflicts) {
    conflicts = nextConflicts;
    list.replaceChildren();
    pool.replaceChildren();
    for (const [code, team] of Object.entries(teams)) {
      const position = positions.indexOf(code);
      const button = element("button", "rank-tile");
      button.type = "button";
      button.dataset.team = code;
      button.toggleAttribute("data-conflict", conflicts.has(code));
      const text = position < 0 ? t("Sin puesto", "Unplaced") : t(`${position + 1}.º puesto`, `Place ${position + 1}`);
      button.title = `${teamCode(code)} · ${team.name} · ${text}`;
      button.setAttribute("aria-label", button.title + (conflicts.has(code) ? t(" · Suma incompatible", " · Incompatible sum") : ""));
      button.append(element("span", "", teamCode(code)), element("span", "rank-number", position < 0 ? "—" : position + 1));
      if (position >= 0) {
        button.dataset.rank = position;
        button.dataset.place = position + 1;
        draggable(button, dragType, String(position));
      }
      dropTarget(button, dragType, (moving) => {
        const rank = Number(moving);
        if (Number.isInteger(rank) && rank >= 0 && rank < positions.length) move(code, rank);
      });
      button.setAttribute("aria-pressed", String(position >= 0 && position === selection));
      button.addEventListener("click", () => {
        if (selection !== null) move(code, selection);
        else if (position >= 0) select(position);
      });
      if (position >= 0) button.addEventListener("dblclick", () => move(code, -1));
      button.addEventListener("keydown", (event) => {
        if (["Backspace", "Delete"].includes(event.key) && position >= 0) {
          event.preventDefault();
          move(code, -1);
        }
      });
      list.append(button);
    }
    positions.forEach((code, position) => {
      if (code) return;
      const badge = element("button", "rank-badge", position + 1);
      badge.type = "button";
      badge.dataset.rank = position;
      badge.dataset.place = position + 1;
      badge.title = t(`Asignar el ${position + 1}.º puesto`, `Assign place ${position + 1}`);
      badge.setAttribute("aria-label", badge.title);
      badge.setAttribute("aria-pressed", String(position === selection));
      draggable(badge, dragType, String(position));
      badge.addEventListener("click", () => select(position));
      pool.append(badge);
    });
    if (!pool.childElementCount) pool.append(element("span", "rank-empty", t("Suelta aquí para quitar un puesto", "Drop here to remove a place")));
  }

  dropTarget(pool, dragType, (value) => {
    const code = positions[Number(value)];
    if (code) move(code, -1);
  });
  return { render, resetSelection: () => { selection = null; } };
}

