/*
 * PRODUCT CATEGORIES
 * ------------------
 * id/slug: used in links, e.g. products.html?cat=peanuts
 * order:   position in menus and on the home page (lowest first)
 * accent:  colour theme of the category section on the home page
 *          one of: "chilli", "leaf", "mango", "plum"
 */
window.CATEGORIES = [
  {
    id: "peanuts",
    slug: "peanuts",
    name: "Peanuts",
    description: "Masala, salted and coated. Three ways to snack on peanuts.",
    order: 1,
    accent: "chilli"
  },
  {
    id: "dal-matar",
    slug: "dal-matar",
    name: "Dal & Matar",
    description: "Moong dal, chana dal and chatpata matar. The tea-time regulars.",
    order: 2,
    accent: "leaf"
  },
  {
    id: "mixtures-bhujia",
    slug: "mixtures-bhujia",
    name: "Mixtures & Bhujia",
    description: "Khatta meetha, tikha mitha and more for the namkeen plate.",
    order: 3,
    accent: "mango"
  },
  {
    id: "fun-snacks",
    slug: "fun-snacks",
    name: "Fun Snacks",
    description: "Papad, popcorn, pipe and dal chawal. Light and crunchy.",
    order: 4,
    accent: "plum"
  }
];
