// Presentation layer for the plan builder: evening atmosphere, the house rising out of the
// plan, and a guided walk through the rooms. It only drives what window.__plan exposes.
(() => {
  "use strict";
  const RISE_SECONDS = 5;
  const ROOM_SECONDS = 6;
  const ar = () => document.documentElement.lang !== "en";
  const text = (a, e) => (ar() ? a : e);
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const mix = (a, b, t) => a + (b - a) * t;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const canvasTexture = (lib, width, height, paint) => {
    const c = document.createElement("canvas");
    c.width = width;
    c.height = height;
    paint(c.getContext("2d"), width, height);
    const t = new lib.CanvasTexture(c);
    t.colorSpace = "srgb";
    return t;
  };

  const skyTexture = (lib) => {
    const t = canvasTexture(lib, 8, 512, (g, w, h) => {
      const grad = g.createLinearGradient(0, 0, 0, h);
      [[0, "#0b0d24"], [0.34, "#27264f"], [0.52, "#8a5670"], [0.62, "#e8925a"], [0.7, "#4b3440"], [1, "#0d0b12"]]
        .forEach(([at, colour]) => grad.addColorStop(at, colour));
      g.fillStyle = grad;
      g.fillRect(0, 0, w, h);
    });
    t.set = () => {}; // the page recolours the background on a day/night switch
    return t;
  };

  const groundDisc = (lib) => {
    const fade = canvasTexture(lib, 256, 256, (g, w) => {
      const grad = g.createRadialGradient(w / 2, w / 2, w * 0.18, w / 2, w / 2, w / 2);
      grad.addColorStop(0, "#fff");
      grad.addColorStop(1, "#000");
      g.fillStyle = grad;
      g.fillRect(0, 0, w, w);
    });
    fade.colorSpace = "";
    const disc = new lib.Mesh(
      new lib.CircleGeometry(1, 72),
      new lib.StandardMaterial({ color: "#3a3440", roughness: 0.92, transparent: true, alphaMap: fade, depthWrite: false })
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = -0.33;
    disc.receiveShadow = true;
    disc.renderOrder = -1;
    return disc;
  };

  const element = (tag, id, parent) => {
    const e = document.createElement(tag);
    e.id = id;
    parent.appendChild(e);
    return e;
  };

  function start(plan) {
    const viewer = document.getElementById("viewer");
    const screen = document.getElementById("screen");
    const fade = element("div", "cine-fade", screen);
    const title = element("div", "cine-title", screen);
    const bar = element("div", "cine-bar", screen);
    const playButton = element("button", "cine-play", bar);
    const riseButton = element("button", "cine-rise", bar);
    playButton.type = riseButton.type = "button";

    let lib, sky, disc, model;
    let run = 0;
    let touring = false;
    let built = false; // the person asked for a new build, so play the rise again

    const say = (words) => {
      title.textContent = words;
      title.classList.toggle("on", Boolean(words));
    };
    const label = () => {
      document.body.classList.toggle("touring", touring);
      playButton.textContent = touring ? text("■ إيقاف الجولة", "■ Stop the tour") : text("▶ جولة سينمائية", "▶ Cinematic tour");
      riseButton.textContent = text("↻ ابنيه من تاني", "↻ Build it again");
    };
    const stop = () => {
      run += 1;
      touring = false;
      say("");
      fade.classList.remove("on");
      const gl = plan.gl;
      if (gl) {
        gl.clip.constant = plan.cutHeight;
        gl.renderer.clippingPlanes = plan.mode === "cut" ? [gl.clip] : [];
      }
      label();
    };

    // Runs step(progress 0..1) every frame; resolves false if something else took over.
    const animate = (seconds, step, id) =>
      new Promise((done) => {
        // Counts only rendered time: a stalled frame (first shader compile) must not skip the show.
        let elapsed = 0;
        let last = performance.now();
        const tick = (now) => {
          if (id !== run) return done(false);
          elapsed += Math.max(0, Math.min(0.05, (now - last) / 1000));
          last = now;
          const t = Math.min(1, elapsed / seconds);
          step(t);
          if (t < 1) requestAnimationFrame(tick);
          else done(true);
        };
        requestAnimationFrame(tick);
      });

    const dress = () => {
      const gl = plan.gl;
      lib = lib || plan.lib;
      sky = sky || skyTexture(lib);
      disc = disc || groundDisc(lib);
      model = plan.model;
      gl.scene.background = sky;
      model.group.traverse((o) => {
        if (o.material === lib.materials.grass) o.visible = false;
      });
      disc.scale.setScalar(Math.max(model.size.w, model.size.d) * 2.2 + 14);
      disc.position.z = -model.size.d / 2;
      gl.scene.add(disc);
    };

    // The page rewrites lights and materials on every build and day/night switch.
    const relight = () => {
      const gl = plan.gl;
      if (gl.sun.intensity === 0.35) {
        gl.sun.color.set("#ffb27a");
        gl.sun.intensity = 1.15;
        gl.hemi.color.set("#8f96d8");
        gl.hemi.groundColor.set("#6a4632");
        gl.hemi.intensity = 0.75;
        gl.renderer.toneMappingExposure = 1.08;
        gl.scene.environmentIntensity = 0.3;
      }
      const glass = lib.materials.glass;
      const lit = gl.sun.intensity < 2 && plan.mode !== "walk";
      glass.emissive.set(lit ? "#ffae52" : "#000000");
      glass.emissiveIntensity = lit ? 0.85 : 0;
    };

    let home;
    const rise = async () => {
      stop();
      const id = run;
      plan.setMode("outside");
      const gl = plan.gl;
      const orbit = plan.orbit;
      home = home || { model: plan.model, r: orbit.r };
      if (home.model !== plan.model) home = { model: plan.model, r: orbit.r };
      const hero = { az: -0.55, el: 0.2, r: home.r * 0.66 };
      const top = plan.model.size.h + 2;
      say(text("من رسمتك…", "From your plan…"));
      gl.clip.constant = 0.03;
      gl.renderer.clippingPlanes = [gl.clip];
      const finished = await animate(still ? 0.01 : RISE_SECONDS, (t) => {
        const grow = ease(Math.max(0, Math.min(1, (t - 0.12) / 0.78)));
        gl.clip.constant = mix(0.03, top, grow);
        const move = ease(t);
        orbit.az = mix(hero.az - 1.9, hero.az, move);
        orbit.el = mix(1.42, hero.el, move);
        orbit.r = mix(hero.r * 0.82, hero.r, move);
        if (t > 0.6) say(text("…لبيتك", "…to your home"));
      }, id);
      if (!finished) return;
      gl.clip.constant = plan.cutHeight;
      gl.renderer.clippingPlanes = [];
      if (!(await animate(1.6, () => {}, id))) return;
      say("");
      if (!still) await animate(30, (t) => { orbit.az = hero.az + t * 1.6; }, id);
    };

    const tour = async () => {
      stop();
      const id = run;
      touring = true;
      label();
      const chips = [...document.querySelectorAll("#go button")];
      for (const [index, room] of plan.model.rooms.entries()) {
        fade.classList.add("on");
        if (!(await animate(0.5, () => {}, id))) return;
        plan.enter(room);
        const walker = plan.walker;
        const from = { yaw: walker.yaw, x: walker.x, z: walker.z };
        const forward = { x: -Math.sin(from.yaw), z: -Math.cos(from.yaw) };
        fade.classList.remove("on");
        say(chips[index] ? chips[index].textContent : "");
        const done = await animate(ROOM_SECONDS, (t) => {
          const k = still ? 0.5 : ease(t);
          walker.yaw = from.yaw + mix(-0.42, 0.42, k);
          walker.x = from.x + forward.x * 0.45 * k;
          walker.z = from.z + forward.z * 0.45 * k;
          walker.pitch = -0.16;
        }, id);
        if (!done) return;
      }
      rise();
    };

    playButton.onclick = () => (touring ? stop() : tour());
    riseButton.onclick = rise;
    // A touch on the model or on the page's own controls hands control back to the person.
    viewer.addEventListener("pointerdown", (e) => { if (!bar.contains(e.target)) stop(); }, true);
    document.getElementById("edit").addEventListener("click", stop);
    document.getElementById("build").addEventListener("click", () => { built = true; });

    let shown = false;
    const frame = () => {
      const visible = !viewer.hidden && Boolean(plan.model && plan.gl);
      document.body.classList.toggle("cine", visible);
      if (visible) {
        const fresh = model !== plan.model;
        if (fresh) dress();
        if (!shown || (built && fresh)) {
          shown = true;
          built = false;
          if (plan.gl.sun.intensity > 2) document.getElementById("time").click();
          relight();
          rise();
        }
        relight();
      } else if (shown) {
        shown = false;
        stop();
      }
      requestAnimationFrame(frame);
    };
    label();
    requestAnimationFrame(frame);
  }

  const wait = setInterval(() => {
    if (!window.__plan) return;
    clearInterval(wait);
    start(window.__plan);
  }, 100);
})();
