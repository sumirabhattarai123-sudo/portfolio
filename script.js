/* script.js  (one script for the whole single page)
   1) rotating ring around the portrait
   2) navbar highlights the current section
   3) projects gallery: carousel, details, full screen viewer */

/* ---------- 1) rotating ring ---------- */
(() => {
  const stage = document.getElementById("stage");
  const cards = [...document.querySelectorAll(".orbit-card")];
  if (!stage || !cards.length) return;

  const SPEED = 14;        // degrees per second
  const TILT = 0.14;       // front of the ring dips down
  const FACE_FADE = 0.85;  // fade while a card passes over the face
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let angle = 20;
  let velocity = SPEED;
  let target = SPEED;
  let dragging = false;
  let visible = true;
  let lastX = 0;
  let last = performance.now();

  function layout() {
    const r = Math.max(110, Math.min(stage.clientWidth * 0.3, 360));
    const step = 360 / cards.length;

    cards.forEach((card, i) => {
      const a = angle + i * step;
      const rad = (a * Math.PI) / 180;
      const x = Math.sin(rad) * r;
      const z = Math.cos(rad) * r;

      const depth = (z + r) / (2 * r);                         // 0 back, 1 front
      const scale = 0.7 + 0.36 * depth;
      const rotY = ((((a + 180) % 360) + 360) % 360 - 180) * 0.35;

      const front = Math.max(0, z / r);
      const centred = 1 - Math.min(1, Math.abs(x) / (r * 0.42));
      const opacity = (0.5 + 0.5 * depth) * (1 - FACE_FADE * front * centred);

      card.style.transform =
        `translate(-50%, -50%) translate3d(${x}px, ${z * TILT}px, ${z}px) rotateY(${rotY}deg) scale(${scale})`;
      card.style.opacity = opacity.toFixed(3);
      card.style.pointerEvents = opacity < 0.35 ? "none" : "auto";
    });
  }

  function tick(now) {
    const dt = Math.min(now - last, 50) / 1000;
    last = now;

    if (visible) {
      if (!dragging) {
        velocity += (target - velocity) * 0.06;
        angle += velocity * dt;
      }
      layout();
    }
    requestAnimationFrame(tick);
  }

  // slow down on hover so a card is easy to look at
  cards.forEach((card) => {
    card.addEventListener("pointerenter", () => (target = 0));
    card.addEventListener("pointerleave", () => (target = SPEED));
  });

  // drag to spin
  stage.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    angle += (e.clientX - lastX) * 0.35;
    lastX = e.clientX;
  });
  ["pointerup", "pointercancel"].forEach((type) =>
    stage.addEventListener(type, () => (dragging = false))
  );

  // pause when the hero is off screen
  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(stage);

  window.addEventListener("resize", layout);

  layout();
  if (!reduceMotion) requestAnimationFrame(tick);
})();


/* ---------- 2) navbar highlight ---------- */
(() => {
  const links = [...document.querySelectorAll(".nav-links a")];

  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("active", a.hash === `#${entry.target.id}`));
      }),
    { rootMargin: "-45% 0px -50% 0px" }
  );

  links.forEach((a) => {
    const section = a.hash && document.querySelector(a.hash);
    if (section) observer.observe(section);
  });
})();


/* ---------- 3) projects gallery ---------- */
const PROJECTS = [
  {
    src: "images/image1.png",
    title: "Hair Is Art",
    type: "Salon poster",
    tools: "PhotoCraft, Figma",
    about: "A salon poster showing a painter brushing strokes into long, wavy hair, with the line 'Your Hair is Art' on a warm vintage background.",
    why: "To present hair styling as an art form, using a painting concept instead of a usual salon photo.",
  },
  {
    src: "images/Frame 54 (1).png",
    title: "Crafteell Services",
    type: "Brand promotion poster",
    tools: "PhotoCraft, Figma",
    about: "A promotional poster for Crafteell listing social media, branding, poster and logo design, framed by design tool graphics in orange and black.",
    why: "To show the design services on offer at a glance, with a clear question that speaks to potential clients.",
  },
  {
    src: "images/image25.png",
    title: "Garden to Cup",
    type: "Surreal tea poster",
    tools: "PhotoCraft, Figma",
    about: "A surreal tea advertisement where a family shares tea while sitting on a giant tea leaf in a green garden.",
    why: "To connect the cup of tea with where it comes from, using an unusual sense of scale to catch attention.",
  },
  {
    src: "images/image3.png",
    title: "Voccea Bakery",
    type: "Bakery ad",
    tools: "PhotoCraft, Figma",
    about: "A bakery advertisement featuring a chocolate-topped cheesecake with raspberries on a soft cream background.",
    why: "To make the cake the hero, with plenty of space and light text that feels handmade and fresh.",
  },
  {
    src: "images/image4.png",
    title: "Radiant Glow",
    type: "Beauty poster",
    tools: "PhotoCraft, Figma",
    about: "A makeup booking poster with a close-up portrait, large layered type and warm brown tones.",
    why: "To practise combining bold and script fonts while keeping the face as the focus.",
  },
  {
    src: "images/image24.png",
    title: "Stock Clearance Sale",
    type: "Sale poster redesign",
    tools: "PhotoCraft, Figma",
    about: "A redesign of a Beauty Bees clearance sale poster, with skincare products arranged on a chessboard to match 'Checkmate Prices'.",
    why: "To practise organising many products and an offer in one clear, playful layout.",
  },
  {
    src: "images/image6.jpeg",
    title: "Common Kingfisher",
    type: "Editorial design",
    tools: "PhotoCraft, Figma",
    about: "An informational design about the common kingfisher, pairing large type with a bird in flight on deep green.",
    why: "To practise balancing text and imagery, using colours taken from the bird itself.",
  },
  {
    src: "images/image21.png",
    title: "Start With Trust",
    type: "Business poster",
    tools: "PhotoCraft, Figma",
    about: "A business poster showing a handshake from above, with orange chairs and a bold headline on black.",
    why: "To express partnership in one image and lead the eye from the headline to the 'Let's Talk' button.",
  },
  {
    src: "images/image23.png",
    title: "The Ordinary Peel",
    type: "Skincare product ad",
    tools: "PhotoCraft, Figma",
    about: "A product ad for The Ordinary's exfoliating peel, with a deep red palette and three numbered benefits.",
    why: "To practise presenting product information clearly while keeping a premium look.",
  },
  {
    src: "images/image9.png",
    title: "Winter Skincare",
    type: "Seasonal product ad",
    tools: "PhotoCraft, Figma",
    about: "A winter campaign post with two Anua serums in the snow, one wrapped in a knitted scarf.",
    why: "To give skincare a seasonal story with a playful, cosy detail.",
  },
  {
    src: "images/image10.png",
    title: "Burger ad",
    type: "Food ad design",
    tools: "PhotoCraft, Figma",
    about: "A burger promotional design focused on appetising product imagery and an engaging layout.",
    why: "To explore food photography and promotional design.",
  },
  {
    src: "images/image11.jpeg",
    title: "Cake ad",
    type: "Food ad design",
    tools: "PhotoCraft, Figma",
    about: "A dessert promotional design highlighting the cake through a carefully arranged composition.",
    why: "To practise food-focused advertising and layout design.",
  },
  {
    src: "images/image20.png",
    title: "Tea ad",
    type: "Food ad design",
    tools: "PhotoCraft, Figma",
    about: "A tea advertisement designed around product presentation and a visually appealing atmosphere.",
    why: "To practise building a cohesive beverage advertisement.",
  },
   {
    src: "images/image22.png",
    title: "Tea ad",
    type: "Food ad design",
    tools: "PhotoCraft, Figma",
    about: "A promotional tea design featuring a product-focused visual composition.",
    why: "To explore creative approaches to beverage advertising.",
  },
   {
    src: "images/image12.png",
    title: "Tea ad",
    type: "Food ad design",
    tools: "PhotoCraft, Figma",
    about: "A promotional tea design featuring a product-focused visual composition.",
    why: "To explore creative approaches to beverage advertising.",
  },
   {
    src: "images/Frame 55.png",
    title: "Tea ad",
    type: "Food ad design",
    tools: "PhotoCraft, Figma",
    about: "A promotional tea design featuring a product-focused visual composition.",
    why: "To explore creative approaches to beverage advertising.",
  },
  
];

(() => {
  const $ = (id) => document.getElementById(id);

  const wallGrid = $("wallGrid");
  if (!wallGrid) return;

  const lightbox = $("lightbox");
  const lbImg = $("lightboxImg");
  const lbCaption = $("lightboxCaption");
  const lbClose = $("lightboxClose");
  const detail = $("detail");

  const el = {
    tag: $("dTag"),
    title: $("dTitle"),
    about: $("dAbout"),
    type: $("dType"),
    tools: $("dTools"),
    why: $("dWhy"),
    img: $("dImg"),
    num: $("dNum"),
  };

  const n = PROJECTS.length;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


  let shown = 0;
  let swapTimer = 0;
  let trigger = null;

  const pad = (v) => String(v).padStart(2, "0");


  /* ---------- build the poster wall (display only) ---------- */
  // The wall is made wider than the screen. Every column holds all of your
  // posters once (each column starts at a different poster, so neighbours differ)
  // and slides forever. Add a project to PROJECTS and it joins every column.
  function buildWall() {
    wallGrid.textContent = "";

    // measure one column to learn how many are needed to cover the screen
    const probe = document.createElement("div");
    probe.className = "wall-col";
    wallGrid.append(probe);
    const colW = probe.offsetWidth || 160;
    probe.remove();

    const gap = parseFloat(getComputedStyle(wallGrid).columnGap) || 14;
    const cols = Math.max(9, Math.ceil((window.innerWidth * 2.4) / (colW + gap)));

    for (let c = 0; c < cols; c++) {
      const col = document.createElement("div");
      col.className = "wall-col" + (c % 2 ? " down" : "");

      const track = document.createElement("div");
      track.className = "wall-track";

      const set = document.createElement("div");
      set.className = "wall-set";

      for (let r = 0; r < n; r++) {
        const item = document.createElement("div");
        item.className = "wall-item";

        const img = document.createElement("img");
        img.src = PROJECTS[(c * 5 + r) % n].src;
        img.alt = "";
        img.draggable = false;

        item.append(img);
        set.append(item);
      }

      track.append(set);
      col.append(track);
      wallGrid.append(col);

      // repeat the set only if one set is shorter than the column, then loop by exactly one set
      const setH = set.offsetHeight;
      if (setH) {
        const copies = Math.ceil(col.clientHeight / setH) + 1;
        for (let k = 1; k < copies; k++) {
          const copy = set.cloneNode(true);
          copy.setAttribute("aria-hidden", "true");
          track.append(copy);
        }
        track.style.setProperty("--loop", `${setH}px`);
        // same pixel speed for every column, whatever the screen size
        track.style.setProperty("--dur", `${(setH / (24 + (c % 3) * 9)).toFixed(1)}s`);
      }
    }
  }

  buildWall();

  let fitTimer = 0;
  let wallWidth = window.innerWidth;
  window.addEventListener("resize", () => {
    clearTimeout(fitTimer);
    fitTimer = setTimeout(() => {
      // phones fire resize when the address bar hides; only rebuild on a real width change
      if (window.innerWidth === wallWidth) return;
      wallWidth = window.innerWidth;
      buildWall();
    }, 200);
  });


  /* ---------- build thumbnails ---------- */
  const thumbs = PROJECTS.map((p, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "thumb";
    btn.setAttribute("aria-label", `Show ${p.title}`);

    const img = document.createElement("img");
    img.src = p.src;
    img.alt = "";
    img.draggable = false;

    btn.append(img);
    btn.addEventListener("click", () => showDetail(i));
    $("thumbs").append(btn);
    return btn;
  });


  /* ---------- project details ---------- */
  function fillDetail(i) {
    const p = PROJECTS[i];

    el.tag.textContent = p.type;
    el.title.textContent = p.title;
    el.about.textContent = p.about;
    el.type.textContent = p.type;
    el.tools.textContent = p.tools;
    el.why.textContent = p.why;

    el.img.src = p.src;
    el.img.alt = `${p.title} - ${p.type}`;
    el.num.textContent = `${pad(i + 1)} / ${pad(n)}`;

    thumbs.forEach((t, k) => t.classList.toggle("active", k === i));
  }

  function showDetail(i) {
    if (i === shown) return;
    shown = i;

    clearTimeout(swapTimer);
    detail.classList.add("leaving");

    swapTimer = setTimeout(() => {
      fillDetail(shown);
      detail.classList.remove("leaving");
    }, reduceMotion ? 0 : 230);
  }

  $("dView").addEventListener("click", () => openLightbox(shown));
  $("dImg").addEventListener("click", () => openLightbox(shown));


  /* ---------- reveal details on scroll ---------- */
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        detail.classList.add("in-view");
        observer.disconnect();
      },
      { threshold: 0.25 }
    );
    observer.observe(detail);
  } else {
    detail.classList.add("in-view");
  }


  /* ---------- fullscreen lightbox ---------- */
  function openLightbox(i) {
    const p = PROJECTS[i];

    lbImg.src = p.src;
    lbImg.alt = `${p.title} - ${p.type}`;
    lbCaption.textContent = `${p.title}  •  ${p.type}`;

    trigger = document.activeElement;

    lightbox.hidden = false;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.hidden = true;
    document.body.style.overflow = "";

    if (trigger) trigger.focus();
  }

  lbClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });


  /* ---------- initialise ---------- */
  fillDetail(0);
})();
