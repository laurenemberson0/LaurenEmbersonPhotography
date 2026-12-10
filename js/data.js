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
  "images/weddings/Weddings-01.jpg",
  "images/weddings/Weddings-02.jpeg",
  "images/weddings/Weddings-03.jpg",
  "images/weddings/Weddings-04.jpg",
  "images/weddings/Weddings-05.jpg",
  "images/weddings/Weddings-06.jpg",
  "images/weddings/Weddings-07.jpg",
  "images/weddings/Weddings-08.jpg",
  "images/weddings/Weddings-09.jpg",
  "images/weddings/Weddings-10.jpg",
  "images/weddings/Weddings-11.jpg",
  "images/weddings/Weddings-12.jpg",
  "images/weddings/Weddings-13.jpg",
  "images/weddings/Weddings-14.jpg",
  "images/weddings/Weddings-15.jpg",
  "images/weddings/Weddings-16.jpg",
  "images/weddings/Weddings-17.jpg",
  "images/weddings/Weddings-18.jpg",
  "images/weddings/Weddings-19.jpg",
  "images/weddings/Weddings-20.jpg",
  "images/weddings/Weddings-21.jpg",
  "images/weddings/Weddings-22.jpg",
  "images/weddings/Weddings-23.jpg",
  "images/weddings/Weddings-24.jpg",
  "images/weddings/Weddings-25.jpg",
  "images/weddings/Weddings-26.jpg",
  "images/weddings/Weddings-27.jpg",
  "images/weddings/Weddings-28.jpg",
  "images/weddings/Weddings-29.jpg",
  "images/weddings/Weddings-30.jpg",
  "images/weddings/Weddings-31.jpg",
  "images/weddings/Weddings-32.jpg",
  "images/weddings/Weddings-33.jpg",
  "images/weddings/Weddings-34.jpg",
  "images/weddings/Weddings-35.jpg",
  "images/weddings/Weddings-36.jpg",
  "images/weddings/Weddings-37.jpg",
  "images/weddings/Weddings-38.jpg",
  "images/weddings/Weddings-39.jpg",
  "images/weddings/Weddings-40.jpg",
  "images/weddings/Weddings-41.jpg",
  "images/weddings/Weddings-42.jpg",
  "images/weddings/Weddings-43.jpg",
  "images/weddings/Weddings-44.jpg",
  "images/weddings/Weddings-45.jpg"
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
  "images/miscellaneous/Barcelona-1.jpg",
  "images/miscellaneous/Barcelona-2.jpg",
  "images/miscellaneous/Barcelona-3.jpg",
  "images/miscellaneous/Barcelona-4.jpg",
  "images/miscellaneous/Barcelona-5.jpg",
  "images/miscellaneous/Paris-1.jpg",
  "images/miscellaneous/Paris-2.jpg",
  "images/miscellaneous/Paris-3.jpg",
  "images/miscellaneous/Paris-4.jpg",
  "images/miscellaneous/Switzerland-17.jpg",
  "images/miscellaneous/Switzerland-27.jpg",
  "images/miscellaneous/Switzerland-34.jpg",
  "images/miscellaneous/Switzerland-36.jpg",
  "images/miscellaneous/Switzerland-37.jpg",
  "images/miscellaneous/Switzerland-45.jpg",
  "images/miscellaneous/Switzerland-56.jpg",
  "images/miscellaneous/Switzerland-59.jpg",
  "images/miscellaneous/Switzerland-67.jpg",
  "images/miscellaneous/Switzerland-68.jpg",
  "images/miscellaneous/Switzerland-71.jpg"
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
