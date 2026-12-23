// One plan per floor. Each upper floor starts as a copy of the one below; the person can
// change its rooms or upload its own drawing. The builder reads window.__floors.plans().
(() => {
  "use strict";
  const ar = () => document.documentElement.lang !== "en";
  const text = (a, e) => (ar() ? a : e);
  const names = () => [text("الأرضي", "Ground"), text("الأول", "First"), text("التاني", "Second")];

  const copy = (s) => ({
    ...s,
    No: s.No.slice(),
    zn: s.zn.map((r) => ({ ...r })),
    ai: s.ai.map((i) => ({ ...i })),
    el: [],
  });

  function start(plan) {
    let slots = []; // stored floors; the one being edited lives in the page itself
    let current = 0;

    const element = (tag, parent, props = {}) => {
      const e = Object.assign(document.createElement(tag), props);
      parent.appendChild(e);
      return e;
    };

    const card = document.createElement("div");
    card.className = "card";
    card.id = "floorplans";
    document.getElementById("side").prepend(card);
    const heading = element("h2", card);
    const hint = element("p", card, { className: "sub" });
    const tabs = element("div", card, { className: "row" });
    const actions = element("div", card, { className: "row" });
    const upload = element("label", actions, { className: "btn" });
    const uploadText = element("span", upload);
    const file = element("input", upload, { type: "file", accept: "image/*", hidden: true });
    const reset = element("button", actions, { type: "button" });

    const viewerTabs = document.createElement("div");
    viewerTabs.id = "floor-pick";
    document.getElementById("screen").appendChild(viewerTabs);

    const keep = () => {
      const state = plan.state;
      if (state) slots[current] = state;
    };

    const show = (level) => {
      if (level === current) return;
      keep();
      for (let q = 1; q <= level; q++) if (!slots[q]) slots[q] = copy(slots[q - 1]);
      current = level;
      plan.restore(slots[current]);
      render();
    };

    const button = (parent, label, active, onClick) => {
      const b = element("button", parent, { type: "button", textContent: label });
      b.setAttribute("aria-pressed", String(active));
      if (active) b.className = "primary";
      b.onclick = onClick;
    };

    function render() {
      const count = plan.floors;
      card.hidden = count < 2;
      heading.textContent = text("مساقط الأدوار", "Floor plans");
      hint.textContent = text(
        "كل دور بيبدأ نسخة من اللي تحته. اختار الدور وعدّل غرفه، أو ارفع مسقطه.",
        "Each floor starts as a copy of the one below. Pick a floor and edit its rooms, or upload its drawing."
      );
      uploadText.textContent = text(`ارفع مسقط الدور ${names()[current]}`, `Upload the ${names()[current]} floor plan`);
      reset.textContent = text("رجّعه زي اللي تحته", "Copy the floor below");
      actions.hidden = current === 0;
      tabs.replaceChildren();
      for (let q = 0; q < count; q++) button(tabs, names()[q], q === current, () => show(q));

      viewerTabs.replaceChildren();
      const viewing = plan.model?.levels?.length || 1;
      if (viewing < 2 || plan.mode === "outside") return;
      for (let q = 0; q < viewing; q++) {
        button(viewerTabs, names()[q], q === plan.level, () => {
          plan.setLevel(q);
          render();
        });
      }
    }

    file.onchange = () => {
      const chosen = file.files[0];
      if (!chosen) return;
      const url = URL.createObjectURL(chosen);
      const image = new Image();
      image.onload = () => {
        URL.revokeObjectURL(url);
        plan.loadPlan(image);
        render();
        file.value = "";
      };
      image.onerror = () => {
        URL.revokeObjectURL(url);
        hint.textContent = text("تعذّر فتح الصورة", "Could not open this image");
      };
      image.src = url;
    };

    reset.onclick = () => {
      slots[current] = copy(slots[current - 1]);
      plan.restore(slots[current]);
    };

    // A new ground plan starts the floors over.
    const startOver = () => {
      slots = [];
      current = 0;
      render();
    };
    document.getElementById("planfile").addEventListener("change", startOver);
    document.getElementById("sample").addEventListener("click", startOver);

    window.__floors = {
      // Called by the builder. Ground first; a missing floor repeats the one below it.
      plans() {
        keep();
        if (current !== 0) {
          current = 0;
          setTimeout(render, 0);
        }
        return slots.slice(0, plan.floors);
      },
    };

    // The page redraws its own rows with no event, so follow what matters and redraw on change.
    let seen = "";
    setInterval(() => {
      const state = [plan.floors, plan.mode, plan.level, plan.model?.levels?.length, document.documentElement.lang].join();
      if (state !== seen) {
        seen = state;
        if (current >= plan.floors) show(0);
        render();
      }
    }, 200);
  }

  const wait = setInterval(() => {
    if (!window.__plan) return;
    clearInterval(wait);
    start(window.__plan);
  }, 100);
})();
