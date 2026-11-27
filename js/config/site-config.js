/*
 * NIMCOS FOODS — central site configuration
 * -----------------------------------------
 * Every phone number, link and hero setting lives here.
 * Change a value once and it updates across the whole website.
 */
window.SITE_CONFIG = {
  brand: {
    name: "Nimcos Foods",
    shortName: "Nimco's",
    logo: "assets/logo/nimcos-logo.webp",
    logoFallback: "assets/logo/nimcos-logo.png",
    tagline: "Big crunch. Bigger happiness.",
    footerLine: "Namkeen and snacks in handy ₹5 packs."
  },

  contact: {
    // Customer care (calls). Do not mix up with the WhatsApp number.
    customerCare: "7748888028",
    customerCareDisplay: "+91 77488 88028",

    // WhatsApp (enquiries)
    whatsapp: "7999695545",
    whatsappDisplay: "+91 79996 95545",
    whatsappUrl: "https://wa.me/917999695545",

    email: "nimcofood26@gmail.com",

    instagram: "https://instagram.com/nimcosfoods",
    facebook: "https://facebook.com/nimcosfoods",

    supplyRegions: ["Madhya Pradesh", "Uttar Pradesh", "Maharashtra"]
  },

  /*
   * HERO MEDIA
   * mediaType: "image" or "video"
   * image: shown in image mode, and also used as the video poster/fallback.
   * video: an .mp4 file placed in assets/videos/
   */
  hero: {
    mediaType: "image",
    image: "assets/images/hero/hero-background.webp",
    video: "assets/videos/hero-video.mp4",
    imageAlt: "Close-up of masala peanuts, aloo bhujia, chatpata matar and moong dal",
    // Product packs shown beside the hero media (use product slugs from products.js)
    featuredPacks: ["masala-peanuts", "khatta-meetha", "popcorn-butter-salted"]
  },

  /*
   * ABOUT PAGE
   * The "Our story" block stays hidden until you write something here.
   * Use only real information from the owner: when the business started,
   * who runs it, where it is based. Separate paragraphs with \n\n
   */
  about: {
    story: ""
  },

  /*
   * ENQUIRY FORM
   * There is no backend right now, so the form opens WhatsApp or email.
   * To use a form service later (Formspree, Getform, your own API),
   * put its POST URL here. The form will then submit to it and only show
   * "sent" when the service confirms it.
   */
  enquiry: {
    endpoint: "",
    defaultMessage: "Hello Nimcos Foods, I would like to know more about your products."
  }
};
