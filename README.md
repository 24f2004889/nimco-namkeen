# Nimcos Foods website

A static website (HTML, CSS and plain JavaScript). It has no build step and no backend, so it runs on GitHub Pages, Netlify or any normal hosting.

## Run it locally

Open the folder in VS Code and use the **Live Server** extension, or run:

```
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` by double-clicking also works.

## Folder layout

```
index.html        Home
products.html     All products + category listing (products.html?cat=peanuts)
product.html      Product detail (product.html?p=masala-peanuts)
about.html        About us
contact.html      Contact + enquiry form
404.html          Page not found

css/styles.css    All styling. Colours and fonts are at the top (section 1, TOKENS)

js/config/site-config.js   Phone numbers, WhatsApp, email, socials, hero image/video, about story
js/data/categories.js      Product categories
js/data/products.js        Product list
js/core.js                 Header, footer, dropdown, WhatsApp button, animations
js/carousel.js             Centre-focus product carousel
js/pages/*.js              Code for each page

assets/logo/                     Logo + favicon
assets/images/products/          Product pack photos (big + "-sm" small version)
assets/images/hero/              Hero image
assets/images/decorative/        Food texture photos used on the About page
assets/videos/                   Put a hero video here if you want one
```

## Add a new product

1. Save the pack photo in `assets/images/products/`, e.g. `jeera-sev.webp`. A transparent background looks best. Optionally add a smaller copy named `jeera-sev-sm.webp` for cards.
2. Open `js/data/products.js`, copy any product block and change it:
   ```js
   {
     slug: "jeera-sev",
     name: "Jeera Sev",
     category: "mixtures-bhujia",
     image: "assets/images/products/jeera-sev.webp",
     thumb: "assets/images/products/jeera-sev-sm.webp",
     mrp: "₹5",
     packSize: "",
     description: "One short sentence about the snack.",
     packNote: "",
     featured: true
   },
   ```
3. Save. The product now shows up in its category, the catalogue, the menu counts, the enquiry form list and (if `featured: true`) the home page carousels.

`slug` must be unique and use only lowercase letters, numbers and hyphens.

## Add or change a category

Edit `js/data/categories.js`. Each category needs an `id`, `slug`, `name` and `order`. `accent` picks its colour theme: `chilli`, `leaf`, `mango` or `plum`. Then set `category: "<id>"` on the products that belong to it. Menus, filters and home page sections update automatically.

## Change contact details

Everything is in `js/config/site-config.js` under `contact`. Customer care (calls) and WhatsApp are separate numbers. Keep them that way.

## Change the hero image or use a video

In `js/config/site-config.js` under `hero`:

- **Image:** replace `assets/images/hero/hero-background.webp` (a square image works best), or point `image` to a new file.
- **Video:** put an mp4 in `assets/videos/`, set `video` to its path and `mediaType: "video"`. The video plays muted and on loop. The image stays underneath as the poster and fallback, so a slow or missing video never leaves an empty box. Visitors who turn off animations in their device settings see the image.
- `featuredPacks` chooses which three packs float next to the hero image.

## Change the logo

Replace `assets/logo/nimcos-logo.webp` and `assets/logo/nimcos-logo.png` (same names). Use a transparent PNG/WebP. For the favicon, replace `assets/logo/favicon.png` and `apple-touch-icon.png`.

## About page story

The "Our story" section stays hidden until you add real text in `site-config.js` → `about.story`. Separate paragraphs with a blank line (`\n\n`).

## Enquiry form

There's no server right now. The form checks the fields, then opens **WhatsApp** (to 7999695545) or the visitor's **email app** with the full enquiry filled in. It never says "sent" because the visitor still has to press send there.

To receive form entries directly later, create a form endpoint (Formspree, Getform, Web3Forms or your own API) and paste its URL into `site-config.js` → `enquiry.endpoint`. The form then posts JSON to it and shows success only when the server replies OK. There is a hidden spam-trap field already.

## Deploy on GitHub Pages

1. Push this folder to a GitHub repository.
2. Repository → Settings → Pages → Deploy from branch → `main` / root.
3. For a custom domain, add it in the same Pages settings and point the domain's DNS to GitHub.

All paths are relative, so the site also works from a sub-path like `username.github.io/nimcos/`.

## Fonts and animation

Fonts load from Google Fonts: Bricolage Grotesque (headings) and Figtree (text). Animations are written in CSS and plain JS, with no animation library, and switch off automatically for visitors who prefer reduced motion.
