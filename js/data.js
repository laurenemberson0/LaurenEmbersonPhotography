/* ============================================================================
   data.js — THE ONLY FILE YOU EDIT for Lauren Emberson Photography.
   Add/remove images and update your profile + contact info here.
   Keep the quotes, commas, and [ ] { } exactly where they are.
============================================================================ */

/* Your name, shown top-left in the navigation. */
const PHOTOGRAPHER_NAME = "Lauren Emberson";

/* ----------------------------------------------------------------------------
   WEDDINGS gallery (the home page).
   List your image files here. Put the files in images/weddings/.
   They flow into two columns and keep their real proportions.
   To add a photo: add a new "images/weddings/yourphoto.jpg", line.
---------------------------------------------------------------------------- */
const WEDDINGS = [
];

/* ----------------------------------------------------------------------------
   PORTRAITS gallery. Put files in images/portraits/.
---------------------------------------------------------------------------- */
const PORTRAITS = [
  "images/portraits/p1.svg",
  "images/portraits/p2.svg",
  "images/portraits/p3.svg",
  "images/portraits/p4.svg",
  "images/portraits/p5.svg",
  "images/portraits/p6.svg"
];

/* ----------------------------------------------------------------------------
   FAMILIES gallery. Put files in images/families/ and list them here, exactly
   like the WEDDINGS list above (e.g. "images/families/yourphoto.jpg",).
---------------------------------------------------------------------------- */
const FAMILIES = [
  "images/families/Family-1.jpg",
  "images/families/Family-2.jpg",
  "images/families/Family-3.jpg",
  "images/families/Family-4.jpg",
  "images/families/Family-5.jpg",
  "images/families/Family-6.jpg",
  "images/families/Family-7.jpg"
];

/* ----------------------------------------------------------------------------
   MISCELLANEOUS gallery. Put files in images/miscellaneous/ and list them here.
---------------------------------------------------------------------------- */
const MISCELLANEOUS = [
];

/* ----------------------------------------------------------------------------
   PROFILE page.
     photo      -> your portrait (put the file in images/profile/)
     bio        -> your description (write freely between the back-ticks)
     featuredIn -> list of places your work has been featured
---------------------------------------------------------------------------- */
const PROFILE = {
  photo: "images/profile/lauren.jpg",
  bio: `I'm Lauren, a photographer based in British Columbia, Canada,
specializing in documentary style weddings and portraits. I prioritize 
intentional, analog image making as much as possible.`,
  featuredIn: [
    "Amble Mag, 2020",
    "Toronto Fringe Festival, 2019"
  ]
};

/* ----------------------------------------------------------------------------
   CONTACT page.
   To reduce spam scraping, the email and phone are stored in PIECES here and
   the page reassembles them in the browser. Just fill in your real pieces:
     emailUser + "@" + emailDomain  ->  your full email
     phoneDigits (numbers only)     ->  your dialable number
     phoneDisplay                   ->  how the number should read on screen
   Leave any value as "" to hide that line.
---------------------------------------------------------------------------- */
const CONTACT = {
  emailUser: "lauren",
  emailDomain: "laurenemberson.ca",
  phoneDisplay: "+1 (905) 348-9733",
  phoneDigits: "+19053489733",
  instagramHandle: "@lauren.emberson",
  instagramUrl: "https://instagram.com/lauren.emberson"
};
