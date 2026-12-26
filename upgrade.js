/* upgrade.js: load AFTER script.js (it uses your PROJECTS list) */
(() => {
  // CHOOSE YOUR POSTERS: numbers are positions in PROJECTS (1 = first one)
  const PICKS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const HERO_LEFT = [1, 5];
  const HERO_RIGHT = [7, 10];

  const $ = (id) => document.getElementById(id);

  /* ---------- posters beside your portrait ---------- */
  [["left", HERO_LEFT], ["right", HERO_RIGHT]].forEach(([side, nums]) => {
    const box = document.createElement("div");
    box.className = `hero-side ${side}`;
    box.innerHTML = nums.map((n) =>
      `<a href="#detail" class="hero-poster"><img src="${PROJECTS[n - 1].src}" alt="${PROJECTS[n - 1].title}"></a>`
    ).join("");
    $("stage").append(box);
  });

  /* ---------- case study grid (replaces the old details) ---------- */
  const section = $("detail");
  section.innerHTML = `
    <h2 class="cases-title">Case studies</h2>
    <p class="cases-lead">Tap a poster to see why and how I made it.</p>
    <div class="cases"></div>`;

  const view = document.createElement("div");
  view.className = "case";
  view.setAttribute("role", "dialog");
  view.setAttribute("aria-modal", "true");
  view.setAttribute("aria-labelledby", "cTitle");
  view.innerHTML = `
    <button type="button" class="case-back">← Back to projects</button>
    <div class="case-inner">
      <button type="button" class="case-poster" aria-label="View poster full screen"><img id="cImg" alt=""></button>
      <div>
        <h3 class="case-title" id="cTitle"></h3>
        <p id="cAbout"></p>
        <dl class="case-meta">
          <div><dt>Category</dt><dd id="cType"></dd></div>
          <div><dt>Tools</dt><dd id="cTools"></dd></div>
        </dl>
        <h4>Why I made this</h4>
        <p id="cWhy"></p>
        <button type="button" class="btn case-full">View full screen</button>
      </div>
    </div>`;
  document.body.append(view);

  let current;

  function openCase(p) {
    current = p;
    $("cImg").src = p.src;
    $("cImg").alt = p.title;
    ["title", "about", "type", "tools", "why"].forEach((key) => {
      $("c" + key[0].toUpperCase() + key.slice(1)).textContent = p[key];
    });
    view.classList.add("open");
    view.scrollTop = 0;
    document.body.classList.add("case-open");
    history.pushState({ case: true }, ""); // so the phone back button closes it
    view.querySelector(".case-back").focus();
  }

  PICKS.forEach((n) => {
    const p = PROJECTS[n - 1];
    if (!p) return;
    const card = document.createElement("button");
    card.type = "button";
    card.className = "case-card";
    card.innerHTML = `<img src="${p.src}" alt="" loading="lazy"><strong>${p.title}</strong><span>${p.type}</span>`;
    card.addEventListener("click", () => openCase(p));
    section.querySelector(".cases").append(card);
  });

  /* ---------- full screen (uses your existing lightbox) ---------- */
  const lightbox = $("lightbox");
  function fullScreen() {
    $("lightboxImg").src = current.src;
    $("lightboxImg").alt = current.title;
    $("lightboxCaption").textContent = `${current.title}  •  ${current.type}`;
    lightbox.hidden = false;
    lightbox.classList.add("open");
    $("lightboxClose").focus();
  }
  view.querySelector(".case-poster").addEventListener("click", fullScreen);
  view.querySelector(".case-full").addEventListener("click", fullScreen);

  /* ---------- closing ---------- */
  view.querySelector(".case-back").addEventListener("click", () => history.back());
  window.addEventListener("popstate", () => {
    view.classList.remove("open");
    lightbox.classList.remove("open");
    lightbox.hidden = true;
    document.body.classList.remove("case-open");
    document.body.style.overflow = "";
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && view.classList.contains("open") && !lightbox.classList.contains("open")) history.back();
  }, true);
})();
