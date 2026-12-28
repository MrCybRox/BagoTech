const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const wa = msg => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
const page = document.body.dataset.page;
document.title = document.title.replace("Your Agency", SITE.name);

/* Header, footer aur WhatsApp button: har page par ek jaise */
const pages = [["index", "Home"], ["about", "About"], ["services", "Services"], ["portfolio", "Portfolio"], ["contact", "Contact"]];
const links = pages.map(([f, n]) => `<a href="${f}.html" class="${f === page ? "on" : ""}">${n}</a>`).join("");
document.body.insertAdjacentHTML("afterbegin", `<header><nav class="wrap">
  <a class="logo" href="index.html"><img src="images/logo-on-dark.svg" alt="${esc(SITE.name)}"></a>
  <button class="menu" aria-label="Menu" aria-expanded="false">☰</button>
  <div class="links">${links}</div></nav></header>`);
document.body.insertAdjacentHTML("beforeend", `<footer><div class="wrap grid">
  <div><img src="images/logo-on-dark.svg" alt="${esc(SITE.name)}"><p>${esc(SITE.tagline)}</p></div>
  <div><h3>Pages</h3>${links}</div>
  <div><h3>Contact</h3><a href="tel:+${SITE.whatsapp}">${esc(SITE.phoneShown)}</a><a href="mailto:${SITE.email}">${esc(SITE.email)}</a><p>${esc(SITE.city)}</p></div>
  <div><h3>Follow</h3>${Object.entries(SITE.social).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join("")}</div>
  </div></footer>
  <a class="wa" href="${wa("Hello, I would like to know about your services.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#fff" stroke-width="2.4"><path d="M16 4a12 12 0 0 0-10.3 18L4 28l6.2-1.6A12 12 0 1 0 16 4z"/><path fill="#fff" stroke="none" d="M12 10c.5-.3 1.3-.3 1.6.4l1.200 2.900-1.100 1.500c1 2.100 2.500 3.500 4.600 4.500l1.200-1.400 2.800 1.300c.2 1.800-1.200 3-2.900 2.900-4.600-.3-9.200-5-9.300-9 0-1.400.900-2.600 1.900-3.100z"/></svg></a>`);
$(".menu").onclick = e => e.currentTarget.setAttribute("aria-expanded", $(".links").classList.toggle("open"));

/* content from config.js */
const fill = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
/* line icons */
const svg = d => `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICONS = {
  "Content Creation": '<path d="M4 20l4-1L19 8l-3-3L5 16z M14 7l3 3"/>',
  "AI Reel Creation": '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M10 9l5 3-5 3z"/>',
  "Social Media Management": '<circle cx="6" cy="12" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M8.3 11l6.400-3.800M8.300 13l6.400 3.800"/>',
  "TikTok Ads": '<path d="M13 4v11a4 4 0 1 1-4-4M13 4c.5 3 2.500 4.500 5 5"/>',
  "Facebook Ads": '<path d="M4 10v4h3l8 5V5l-8 5z M18 9a4 4 0 0 1 0 6"/>',
  "Google Ads": '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>',
  "Shopify Stores": '<path d="M5 8h14l-1 12H6z M9 8a3 3 0 0 1 6 0"/>',
  "Web Development": '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14"/>'
};
/* Home: service par click -> Services page. Services page: click -> Contact form */
const contactLink = (service, plan) => `contact.html?service=${encodeURIComponent(service)}${plan ? "&plan=" + encodeURIComponent(plan) : ""}`;
const card = ([t, d, i], href, label) => `<a class="card link reveal" href="${href}"><div class="ico">${ICONS[t] ? svg(ICONS[t]) : esc(i)}</div><h3>${t}</h3><p>${d}</p><span class="more">${label} →</span></a>`;
fill("services-all", SERVICES.map(s => card(s, contactLink(s[0]), "Send query")).join(""));
fill("services-top", SERVICES.map(s => card(s, "services.html", "View details")).join(""));

/* har service ke plans (plans.js se) */
const tabs = $("#plan-tabs");
if (tabs && typeof PLANS !== "undefined") {
  tabs.innerHTML = Object.keys(PLANS).map((n, i) => `<button type="button" class="${i ? "" : "on"}" aria-pressed="${!i}">${esc(n)}</button>`).join("");
  const show = service => fill("plan-cards", PLANS[service].map((items, i) => `<article class="card pack ${i === 1 ? "hot" : ""}" style="animation-delay:${i * .1}s">
    <p class="tag">${esc(service)}</p><h3>${PLAN_NAMES[i]}</h3><div class="price">${esc(PLAN_PRICES[i])}</div>
    <ul>${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <a class="btn" href="${contactLink(service, PLAN_NAMES[i])}">Choose ${PLAN_NAMES[i]}</a></article>`).join(""));
  tabs.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    tabs.querySelectorAll("button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    show(b.textContent);
  };
  show(Object.keys(PLANS)[0]);
}

/* team card: photo na ho ya na mile to initials nazar aate hain */
const person = p => `<article class="card member reveal">
  <div class="portrait">
    <svg class="initials" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><circle cx="12" cy="8" r="4.5"/><path d="M3.5 21c.6-4.6 4-7 8.500-7s7.900 2.400 8.500 7z"/></svg>
    ${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" onerror="this.remove()">` : ""}
    <span class="badge">${esc(p.role)}</span>
  </div>
  <div class="info"><h3>${esc(p.name)}</h3><p>${esc(p.work)}</p></div></article>`;
fill("leaders", person(SITE.ceo));
fill("team", SITE.team.slice(0, 4).map(person).join(""));

fill("packages", SITE.packages.map(p => `<article class="card pack reveal ${p.featured ? "hot" : ""}">
  <h3>${esc(p.name)}</h3><div class="price">${esc(p.price)}</div><ul>${p.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
  <a class="btn" target="_blank" rel="noopener" href="${wa(`Hello, I am interested in the ${p.name} package.`)}">Ask about ${esc(p.name)}</a></article>`).join(""));

/* tasveer na mile to .png/.jpeg try hota hai, phir design wala box */
const mock = `<div class="mock" aria-label="Sample preview"><b></b><s></s><s></s><u><i></i><i></i><i></i></u></div>`;
const videoFor = p => p.video || { "Content Creation": "assets/videos/content.mp4", "AI Reel Creation": "assets/videos/ai-reel.mp4" }[p.type];
const isResults = p => ["Facebook Ads", "Google Ads", "TikTok Ads"].includes(p.type);
const shot = p => videoFor(p) ? `<video src="${esc(videoFor(p))}" muted loop playsinline preload="metadata"></video>`
  : p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}">` : mock;
document.addEventListener("error", e => {
  const img = e.target;
  if (!img.matches || !img.matches(".shot img")) return;
  const next = { jpg: "png", png: "jpeg" }[img.src.split(".").pop()];
  if (next) img.src = img.src.replace(/\w+$/, next); else img.outerHTML = mock;
}, true);
/* video na mile to design wala box nazar aata hai */
document.addEventListener("error", e => { if (e.target.matches && e.target.matches(".shot video")) e.target.outerHTML = mock; }, true);

/* link wale buttons naye tab mein, baqi isi page par khulte hain */
const link = (url, label) => url
  ? `<a class="btn" target="_blank" rel="noopener" href="${esc(url)}">${esc(label)}</a>`
  : `<button type="button" class="btn soon" data-label="${esc(label)}">${esc(label)}</button>`;
const buttons = p => {
  if (videoFor(p)) return `<button type="button" class="btn view">Watch reel</button>`;
  if (isResults(p)) return `<button type="button" class="btn view">View results</button>`;
  return p.links ? p.links.map(l => link(l.url, l.label)).join("") : link(p.link, "View live project");
};
fill("work-top", (SITE.projects || []).slice(0, 3).map(p => `<a class="card work reveal" href="portfolio.html"><div class="shot">${shot(p)}</div><p class="tag">${esc(p.type)}</p><h3>${esc(p.title)}</h3></a>`).join(""));
fill("projects", (SITE.projects || []).map(p => `<article class="project reveal" data-type="${esc(p.type)}">
  <div class="shot">${shot(p)}</div>
  <div><p class="tag">${esc(p.type)}</p><h2>${esc(p.title)}</h2><p class="lead">${esc(p.text)}</p>
  <div class="btns">${buttons(p)}</div></div></article>`).join(""));

/* query form -> WhatsApp */
const form = $("#query");
if (form) {
  form.service.innerHTML = SERVICES.map(s => `<option>${s[0]}</option>`).join("") + "<option>Something else</option>";
  /* link se aayi hui service aur plan pehle se select */
  const q = new URLSearchParams(location.search), chosen = q.get("service"), plan = q.get("plan");
  if (SERVICES.some(x => x[0] === chosen)) {
    form.service.value = chosen;
    form.message.value = plan ? `I am interested in the ${plan} plan for ${chosen}.` : `I would like to know more about ${chosen}.`;
    setTimeout(() => form.scrollIntoView({ block: "center" }), 150);
  }
  form.onsubmit = e => {
    e.preventDefault();
    const d = new FormData(form);
    const msg = `New query\nName: ${d.get("name")}\nPhone: ${d.get("phone")}\nService: ${d.get("service")}\nMessage: ${d.get("message")}`;
    window.open(wa(msg), "_blank");
    $("#note").textContent = "WhatsApp is opening. Press send there to deliver your message.";
  };
}
fill("contact-info", `<p><b>WhatsApp / Phone:</b> ${esc(SITE.phoneShown)}</p><p><b>Email:</b> ${esc(SITE.email)}</p><p><b>Location:</b> ${esc(SITE.city)}</p>`);

/* Numbers aur reviews (config.js se aate hain) */
document.querySelectorAll("[data-stats]").forEach(el => el.innerHTML = (SITE.stats || []).map(s =>
  `<div class="reveal zoom"><b><span ${+s.value ? `data-count="${+s.value}"` : ""}>${esc(s.value)}</span>${esc(s.suffix)}</b>${esc(s.label)}</div>`).join(""));
document.querySelectorAll("[data-reviews]").forEach(el => el.innerHTML = (SITE.reviews || []).map(r =>
  `<figure class="card review reveal zoom">${r.sample ? '<span class="sample">Sample review</span>' : ""}<blockquote>${esc(r.text)}</blockquote>
  <figcaption><i>${esc(r.name[0])}</i><span><b>${esc(r.name)}</b>${esc(r.business)}</span></figcaption></figure>`).join(""));

/* Reels: video mile to chalegi, warna rangeen card nazar aayega */
const reels = SITE.reels || [1, 2, 3, 4].map(n => ({ title: "Reel " + n, text: "", video: `assets/videos/reel${n}.mp4` }));
fill("reels", reels.map((r, i) => `<figure class="reel r${i % 4 + 1} reveal zoom">
  <video src="${esc(r.video)}" muted loop playsinline preload="metadata"></video>
  <button type="button" class="play" aria-label="Play ${esc(r.title)} with sound">▶</button>
  <figcaption><b>${esc(r.title)}</b>${esc(r.text)}</figcaption></figure>`).join(""));

document.querySelectorAll(".reel").forEach(card => {
  const v = card.querySelector("video"), btn = card.querySelector(".play");
  v.onerror = () => { v.remove(); btn.disabled = true; };
  v.onloadeddata = () => card.classList.add("ready");
  /* Screen par aate hi video baghair awaz ke chalti hai */
  new IntersectionObserver(([e]) => {
    if (!v.isConnected) return;
    if (e.isIntersecting && !matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => { });
    else { v.pause(); v.muted = true; card.classList.remove("sound"); }
  }, { threshold: .4 }).observe(card);
  /* Click karne par awaz ke saath chalti hai */
  card.onclick = () => {
    if (!v.isConnected) return;
    const on = !card.classList.contains("sound");
    document.querySelectorAll(".reel").forEach(c => { c.classList.remove("sound"); const x = c.querySelector("video"); if (x) x.muted = true; });
    card.classList.toggle("sound", on); v.muted = !on;
    if (on) v.play().catch(() => { });
  };
});

/* Har section ki animation */
const fx = (sel, c) => document.querySelectorAll(sel).forEach(el => el.classList.add(c));
fx("#services-top .card, #services-all .card, #team .card", "zoom");
fx(".steps .card", "flip-in");
fx("#leaders .card", "zoom");

/* Ginti wali animation */
const counter = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  counter.unobserve(e.target);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const end = +e.target.dataset.count; let n = 0;
  e.target.textContent = 0;
  const step = Math.ceil(end / 30);
  const t = setInterval(() => { n = Math.min(end, n + step); e.target.textContent = n; if (n >= end) clearInterval(t); }, 50);
}));
document.querySelectorAll("[data-count]").forEach(el => counter.observe(el));

/* scroll animation */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
document.documentElement.classList.add("js");

/* portfolio filter */
const filters = $("#filters");
if (filters) {
  const types = ["All", ...new Set((SITE.projects || []).map(p => p.type))];
  filters.innerHTML = types.map((t, i) => `<button type="button" class="${i ? "" : "on"}">${esc(t)}</button>`).join("");
  filters.onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    filters.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    document.querySelectorAll(".project").forEach(p => { p.hidden = b.textContent !== "All" && p.dataset.type !== b.textContent; p.classList.add("in"); });
  };
}

/* motion */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll(".grid").forEach(g => [...g.children].forEach((c, i) => c.style.setProperty("--d", (i % 4) * 0.1 + "s")));
document.body.insertAdjacentHTML("beforeend", '<div class="progress"></div><button class="top" aria-label="Back to top">↑</button>');
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $(".progress").style.transform = `scaleX(${max ? scrollY / max : 0})`;
  $(".top").classList.toggle("show", scrollY > 500);
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$(".top").onclick = () => scrollTo({ top: 0, behavior: "smooth" });
const rot = $("#rot");
if (rot && !calm) {
  const words = ["buying", "following", "calling", "ordering"]; let n = 0;
  setInterval(() => { rot.classList.add("out"); setTimeout(() => { rot.textContent = words[++n % words.length]; rot.classList.remove("out"); }, 350); }, 2600);
}
if (!calm && matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".card").forEach(c => {
    c.onpointermove = e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty("--mx", x * 100 + "%"); c.style.setProperty("--my", y * 100 + "%");
      c.style.transform = `perspective(700px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-6px)`;
    };
    c.onpointerleave = () => c.style.transform = "";
  });
}

/* Portfolio mein har doosra project ulta (tasveer right side par) */
const alternate = () => [...document.querySelectorAll(".project:not([hidden])")].forEach((p, i) => p.classList.toggle("flip", i % 2 === 1));
alternate();
if (filters) filters.addEventListener("click", alternate);

document.head.insertAdjacentHTML("beforeend", '<link rel="icon" href="images/logo-mark.svg">');

/* bari tasveer / video wala popup */
const projectList = $("#projects");
if (projectList) {
  document.body.insertAdjacentHTML("beforeend", '<dialog class="viewer" aria-label="Preview"><button type="button" class="close" aria-label="Close">✕</button><div></div></dialog>');
  const box = $(".viewer"), body = box.querySelector("div");
  box.onclick = e => { if (e.target === box || e.target.closest(".close")) box.close(); };
  box.onclose = () => body.innerHTML = "";

  const open = project => {
    const media = project.querySelector(".shot video, .shot img");
    if (!media) body.innerHTML = "<p>Preview coming soon.</p>";
    else if (media.tagName === "VIDEO") body.innerHTML = `<video src="${esc(media.getAttribute("src"))}" controls autoplay loop playsinline></video>`;
    else body.innerHTML = `<img src="${esc(media.getAttribute("src"))}" alt="${esc(media.alt)}">`;
    box.showModal();
  };

  projectList.onclick = e => {
    const soon = e.target.closest(".soon");
    if (soon) { soon.textContent = "Link coming soon"; setTimeout(() => soon.textContent = soon.dataset.label, 2000); return; }
    const project = e.target.closest(".project");
    if (!project) return;
    if (e.target.closest(".view") || (e.target.closest(".shot") && project.querySelector(".view"))) open(project);
  };

  /* reels screen par aate hi baghair awaz chalti hain */
  const play = new IntersectionObserver(es => es.forEach(({ target, isIntersecting }) => {
    if (isIntersecting && !matchMedia("(prefers-reduced-motion: reduce)").matches) target.play().catch(() => { });
    else target.pause();
  }), { threshold: .4 });
  projectList.querySelectorAll("video").forEach(v => play.observe(v));
}

/* extra animations */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  /* page ki badi heading lafz ba lafz upar aati hai */
  const h = $(".page-hero h1");
  if (h) h.innerHTML = h.textContent.split(" ").map((w, i) => `<span class="word" style="animation-delay:${i * 0.12}s">${esc(w)}</span>`).join(" ");
  /* hero mein udte hue chhote dots */
  document.querySelectorAll(".hero").forEach(hero => hero.insertAdjacentHTML("beforeend",
    Array.from({ length: 18 }, (_, i) => `<i class="dot" aria-hidden="true" style="left:${(i * 37) % 100}%;animation-delay:-${(i * 1.7) % 12}s;animation-duration:${9 + (i % 5) * 2}s"></i>`).join("")));
  /* buttons mouse ki taraf halka sa khinchte hain */
  if (matchMedia("(hover: hover)").matches) document.querySelectorAll(".btn").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.12}px ${(e.clientY - r.top - r.height / 2) * 0.2}px`; });
    b.addEventListener("pointerleave", () => b.style.translate = "");
  });
}

/* ===== mazeed animations ===== */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  /* logo wala opening, ek visit mein sirf ek baar */
  let seen = false;
  try { seen = sessionStorage.getItem("intro"); sessionStorage.setItem("intro", "1"); } catch (e) { }
  if (!seen) {
    document.body.insertAdjacentHTML("beforeend", '<div class="intro" aria-hidden="true"><img src="images/logo-on-dark.svg" alt=""><i></i></div>');
    setTimeout(() => $(".intro").remove(), 1900);
  }

  /* button click par lehar */
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest(".btn"); if (!b) return;
    const r = b.getBoundingClientRect(), s = document.createElement("span");
    s.className = "ripple"; s.style.left = e.clientX - r.left + "px"; s.style.top = e.clientY - r.top + "px";
    b.appendChild(s); setTimeout(() => s.remove(), 600);
  });

  /* steps ke upar scroll ke saath line banti hai */
  const steps = $(".steps");
  if (steps) {
    steps.insertAdjacentHTML("beforebegin", '<div class="track" aria-hidden="true"><i></i></div>');
    const line = $(".track i");
    const draw = () => { const r = steps.getBoundingClientRect(); line.style.transform = `scaleX(${Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.7)))})`; };
    addEventListener("scroll", draw, { passive: true }); draw();
  }

  if (matchMedia("(hover: hover)").matches) {
    /* mouse ke peeche halki roshni, aur hero mein 3D harkat */
    document.body.insertAdjacentHTML("beforeend", '<div class="glow" aria-hidden="true"></div>');
    const glow = $(".glow"), stage = $(".stage");
    addEventListener("pointermove", e => {
      glow.style.opacity = 1;
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      if (stage) stage.style.transform = `perspective(900px) rotateY(${(e.clientX / innerWidth - 0.5) * 16}deg) rotateX(${(0.5 - e.clientY / innerHeight) * 10}deg)`;
    }, { passive: true });
  }
}

/* ===== Home: logo ke gird ghoomti services + scroll wala bara text ===== */
if (page === "index") {
  const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n] || '<circle cx="12" cy="12" r="6"/>'}</svg>`;
  const planets = SERVICES.map(([n], i) => `<div class="arm" style="--a:${i * 360 / SERVICES.length}deg"><a class="planet" href="services.html" aria-label="${esc(n)}"><span>${icon(n)}<b>${esc(n)}</b></span></a></div>`).join("");
  $(".marquee").insertAdjacentHTML("beforebegin", `<section class="dark universe"><div class="wrap">
    <div class="head"><h2>Everything around your brand</h2><p class="lead">Eight services that work together. Tap one to see the details.</p></div>
    <div class="orbit"><div class="core"><img src="images/logo-mark.svg" alt="${esc(SITE.name)}"></div><div class="spin">${planets}</div></div></div></section>`);

  /* bara text: khud loop mein chalta hai. Do barabar hisse, is liye jora nazar nahi aata */
  const loop = words => { const half = `<span>${words.map(w => w + " <i>✦</i> ").join("").repeat(2)}</span>`; return `<div>${half}${half}</div>`; };
  $(".cta").insertAdjacentHTML("beforebegin", `<div class="giant" aria-hidden="true">${loop(["Create", "Promote", "Sell", "Grow"])}${loop(["Content", "Reels", "Ads", "Stores", "Websites"])}</div>`);
}
