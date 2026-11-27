/*
 * PRODUCTS
 * --------
 * To add a product:
 *   1. Put a front-of-pack photo in assets/images/products/ (webp or png, transparent background looks best)
 *   2. Copy one block below, change the values, and give it a unique slug
 *   3. Set "category" to an id from categories.js
 * It will appear automatically in its category, the catalogue and the home page.
 *
 * Fields
 *   slug        unique id used in the link: product.html?p=<slug>
 *   name        product name shown on the site
 *   category    category id from categories.js
 *   image       large photo
 *   thumb       small photo for cards (optional, falls back to image)
 *   mrp         price printed on the pack (leave "" to hide)
 *   packSize    weight, e.g. "22 g" (leave "" until confirmed)
 *   description one or two short sentences
 *   packNote    anything printed on the pack worth mentioning (optional)
 *   featured    true = shown in the home page carousels
 */
window.PRODUCTS = [
  {
    slug: "masala-peanuts",
    name: "Masala Peanuts",
    category: "peanuts",
    image: "assets/images/products/masala-peanuts.webp",
    thumb: "assets/images/products/masala-peanuts-sm.webp",
    mrp: "₹5",
    packSize: "",
    description: "Crunchy peanuts with a spicy masala coating.",
    packNote: "Tasty & Crispy",
    featured: true
  },
  {
    slug: "salted-peanuts",
    name: "Salted Peanuts",
    category: "peanuts",
    image: "assets/images/products/salted-peanuts.webp",
    thumb: "assets/images/products/salted-peanuts-sm.webp",
    mrp: "₹5",
    packSize: "",
    description: "Plain peanuts with just the right amount of salt.",
    packNote: "Tasty & Crispy",
    featured: true
  },
  {
    slug: "tasty",
    name: "Tasty",
    category: "peanuts",
    image: "assets/images/products/tasty.webp",
    thumb: "assets/images/products/tasty-sm.webp",
    mrp: "₹5",
    packSize: "",
    description: "A crunchy coated snack with a spicy finish.",
    packNote: "Tasty & Crispy",
    featured: true
  },
  {
    slug: "moong-dal",
    name: "Moong Dal",
    category: "dal-matar",
    image: "assets/images/products/moong-dal.webp",
    thumb: "assets/images/products/moong-dal-sm.webp",
    mrp: "₹5",
    packSize: "",
    description: "Crisp moong dal, the classic tea-time namkeen.",
    packNote: "Tasty & Crispy",
    featured: true
  },
  {
    slug: "chana-dal",
    name: "Chana Dal",
    category: "dal-matar",
    image: "assets/images/products/chana-dal.webp",
    thumb: "assets/images/products/chana-dal-sm.webp",
    mrp: "₹5",
    packSize: "",
    description: "Spiced chana dal with a proper crunch.",
    packNote: "Tasty & Crispy",
    featured: true
  },
  {
    slug: "chatpata-matar",
    name: "Chatpata Matar",
    category: "dal-matar",
    image: "assets/images/products/chatpata-matar.webp",
    thumb: "assets/images/products/chatpata-matar-sm.webp",
    mrp: "₹5",
    packSize: "",
    description: "Green peas with a tangy, chatpata seasoning.",
    packNote: "Tasty & Crispy",
    featured: true
  },
  {
    slug: "khatta-meetha",
    name: "Khatta Meetha",
    category: "mixtures-bhujia",
    image: "assets/images/products/khatta-meetha.webp",
    thumb: "assets/images/products/khatta-meetha-sm.webp",
    mrp: "₹5",
    packSize: "",
    description: "A sweet and tangy mixture that is hard to stop eating.",
    packNote: "Khate khate mann na bhare",
    featured: true
  },
  {
    slug: "tikha-mitha-mix",
    name: "Tikha Mitha Mix",
    category: "mixtures-bhujia",
    image: "assets/images/products/tikha-mitha-mix.webp",
    thumb: "assets/images/products/tikha-mitha-mix-sm.webp",
    mrp: "₹5",
    packSize: "",
    description: "Spicy and sweet in the same handful.",
    packNote: "Khate khate mann na bhare",
    featured: true
  },
  {
    slug: "corn-mixture",
    name: "Corn Mixture",
    category: "mixtures-bhujia",
    image: "assets/images/products/corn-mixture.webp",
    thumb: "assets/images/products/corn-mixture-sm.webp",
    mrp: "₹5",
    packSize: "",
    description: "A crunchy corn mixture for the namkeen plate.",
    packNote: "50% extra in the ₹5 pack",
    featured: true
  },
  {
    slug: "aloo-bhujia",
    name: "Aloo Bhujia",
    category: "mixtures-bhujia",
    image: "assets/images/products/aloo-bhujia.webp",
    thumb: "assets/images/products/aloo-bhujia-sm.webp",
    mrp: "₹5",
    packSize: "",
    description: "Thin, crunchy potato bhujia.",
    packNote: "Tasty & Crispy",
    featured: false
  },
  {
    slug: "jeera-papad",
    name: "Jeera Papad",
    category: "fun-snacks",
    image: "assets/images/products/jeera-papad.webp",
    thumb: "assets/images/products/jeera-papad-sm.webp",
    mrp: "₹5",
    packSize: "",
    description: "Home-style papad bites with jeera.",
    packNote: "Crispy n crunchy",
    featured: true
  },
  {
    slug: "popcorn-butter-salted",
    name: "Popcorn, Butter Salted",
    category: "fun-snacks",
    image: "assets/images/products/popcorn-butter-salted.webp",
    thumb: "assets/images/products/popcorn-butter-salted-sm.webp",
    mrp: "₹5",
    packSize: "",
    description: "Butter salted popcorn, ready to eat.",
    packNote: "",
    featured: true
  },
  {
    slug: "salted-pipe",
    name: "Salted Pipe",
    category: "fun-snacks",
    image: "assets/images/products/salted-pipe.webp",
    thumb: "assets/images/products/salted-pipe-sm.webp",
    mrp: "₹5",
    packSize: "",
    description: "Light, crunchy pipes with a touch of salt.",
    packNote: "",
    featured: true
  },
  {
    slug: "dal-chawal",
    name: "Dal Chawal",
    category: "fun-snacks",
    image: "assets/images/products/dal-chawal.webp",
    thumb: "assets/images/products/dal-chawal-sm.webp",
    mrp: "₹5",
    packSize: "",
    description: "The taste of dal chawal, with a crispy twist.",
    packNote: "Delicious & crunchy",
    featured: false
  }
];
