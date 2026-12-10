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
