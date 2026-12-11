/* ============================================================================
   main.js — builds the galleries and fills the Profile/Contact pages.
   You should not need to edit this. Edit js/data.js instead.
============================================================================ */

/* Put your name into every nav bar. */
(function setName() {
  document.querySelectorAll(".nav__name").forEach(function (el) {
    if (typeof PHOTOGRAPHER_NAME === "string") el.textContent = PHOTOGRAPHER_NAME;
  });
})();

/* Mobile navigation: a hamburger button in the top bar that opens a full-screen
   overlay (fading in over the photos) showing just the menu of links. Built
   here so every page gets it; it's hidden by CSS on larger screens. */
(function buildMobileMenu() {
  const nav = document.querySelector(".nav");
  if (!nav) return;

  const toggle = document.createElement("button");
  toggle.className = "nav__toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Open menu");
  toggle.setAttribute("aria-expanded", "false");
  toggle.innerHTML =
    '<span class="nav__toggle-bar"></span><span class="nav__toggle-bar"></span>';
  nav.appendChild(toggle);

  const overlay = document.createElement("div");
  overlay.className = "mobile-menu";
  const links = document.createElement("nav");
  links.className = "mobile-menu__links";
  document.querySelectorAll(".nav__center a, .nav__right a").forEach(function (a) {
    const link = document.createElement("a");
    link.href = a.getAttribute("href");
    link.textContent = a.textContent;
    links.appendChild(link);
  });
  overlay.appendChild(links);
  document.body.appendChild(overlay);

  function setOpen(open) {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", function () {
    setOpen(!document.body.classList.contains("menu-open"));
  });
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) setOpen(false);   // tap the backdrop to close
  });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setOpen(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
})();

/* Return a new, randomly shuffled copy of a list (Fisher–Yates).
   Used so the galleries appear in a fresh order on every page load. */
function shuffled(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}

/* Fill a gallery container with framed images from a list.
   The gallery stays hidden (opacity 0 via CSS) until every image has finished
   loading, then it's revealed in one fade — so the photos are simply there,
   already laid out, instead of popping in and reshuffling as they load. */
function buildGallery(id, list) {
  const el = document.getElementById(id);
  if (!el || !Array.isArray(list)) return;

  const srcs = shuffled(list);

  let revealed = false;
  function reveal() {
    if (revealed) return;
    revealed = true;
    el.classList.add("is-ready");
  }

  if (srcs.length === 0) { reveal(); return; }

  const loads = srcs.map(function (src) {
    return new Promise(function (resolve) {
      const img = document.createElement("img");
      img.alt = "";
      img.decoding = "async";
      img.addEventListener("load", resolve);
      img.addEventListener("error", resolve);  // a bad file shouldn't hang the page
      img.src = src;                            // eager load (no lazy), so we can preload
      el.appendChild(img);
    });
  });

  Promise.all(loads).then(reveal);
  setTimeout(reveal, 10000);  // safety net: never stay hidden too long
}
buildGallery("gallery-weddings", typeof WEDDINGS !== "undefined" ? WEDDINGS : []);
buildGallery("gallery-portraits", typeof PORTRAITS !== "undefined" ? PORTRAITS : []);
buildGallery("gallery-families", typeof FAMILIES !== "undefined" ? FAMILIES : []);
buildGallery("gallery-miscellaneous", typeof MISCELLANEOUS !== "undefined" ? MISCELLANEOUS : []);

/* Profile page. */
(function buildProfile() {
  if (typeof PROFILE === "undefined") return;
  const photo = document.getElementById("profile-photo");
  if (photo) { photo.src = PROFILE.photo; photo.alt = PHOTOGRAPHER_NAME || ""; }
  const bio = document.getElementById("profile-bio");
  if (bio) bio.textContent = PROFILE.bio;
  const list = document.getElementById("featured-list");
  if (list && Array.isArray(PROFILE.featuredIn)) {
    PROFILE.featuredIn.forEach(function (item) {
      const p = document.createElement("p");
      p.textContent = item;
      list.appendChild(p);
    });
  }
})();

/* Contact page — a simple stack of links, assembled here in the browser so
   the raw email/phone never appear as plain text in the page source (which is
   what most spam bots scrape). */
(function buildContact() {
  const wrap = document.getElementById("contact-list");
  if (!wrap || typeof CONTACT === "undefined") return;

  function line(html) {
    const p = document.createElement("p");
    p.innerHTML = html;
    wrap.appendChild(p);
  }

  if (CONTACT.emailUser && CONTACT.emailDomain) {
    const addr = CONTACT.emailUser + "@" + CONTACT.emailDomain;   // assembled at runtime
    line('<a href="mailto:' + addr + '">' + addr + "</a>");
  }
  if (CONTACT.phoneDisplay && CONTACT.phoneDigits) {
    line('<a href="tel:' + CONTACT.phoneDigits + '">' + CONTACT.phoneDisplay + "</a>");
  }
  if (CONTACT.instagramHandle && CONTACT.instagramUrl) {
    line('<a href="' + CONTACT.instagramUrl + '" target="_blank" rel="noopener">' +
      CONTACT.instagramHandle + "</a>");
  }
})();
