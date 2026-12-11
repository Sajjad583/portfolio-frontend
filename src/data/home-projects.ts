/** Projects shown in the home page gallery (section.xw), in order. */
export type HomeProject = {
  title: string;
  /** Category line, e.g. "WooCommerce plugin · 2022". */
  meta: string;
  desc: string;
  /** Live site. */
  url: string;
  /** Screenshot under the cover (.hci). Extracted from the base64 data in the static index.html. */
  shot: string;
  shotAlt: string;
  /** Cover image laid over the screenshot (.hcc). */
  cover: string;
};

export const HOME_PROJECTS: HomeProject[] = [
  {
    title: "Cultured Magazine",
    meta: "Platform migration",
    desc: "Moving an established art and culture magazine off a custom-built platform and onto WordPress, without losing a single article, subscriber or membership record.",
    url: "https://culturedmag.com",
    shot: "/images/projects/01-cultured-magazine.jpg",
    shotAlt: "Home page of Cultured Magazine",
    cover: "/images/01-cultured-magazine.jpeg",
  },
  {
    title: "Sales Countdown Timer",
    meta: "WooCommerce plugin · 2022",
    desc: "A commercial WooCommerce plugin for Addify that puts a sale countdown and a stock-sold progress bar on product pages, plus the product page that sells it.",
    url: "https://woocommerce.com/products/product-sale-countdown",
    shot: "/images/projects/02-sales-countdown-timer.jpg",
    shotAlt: "Home page of Sales Countdown Timer for WooCommerce",
    cover: "/images/02-sales-countdown-timer.jpeg",
  },
  {
    title: "Guest Address Thank You",
    meta: "WooCommerce plugin · 2022",
    desc: "A free WooCommerce plugin for Addify that shows guest shoppers their billing and shipping addresses on the order Thank You page, plus the product page that presents it.",
    url: "https://addify.store/product/woocommerce-guest-address-thank-you-page",
    shot: "/images/projects/03-guest-address-thank-you.jpg",
    shotAlt: "Home page of Guest Address Thank You Page for WooCommerce",
    cover: "/images/03-guest-address-thank-you.jpeg",
  },
  {
    title: "Shop the Look Pro",
    meta: "WooCommerce plugin · 2022",
    desc: "A commercial WooCommerce plugin for Addify that lets shoppers buy a whole look (several linked products) straight from one product page, plus the product page that sells it.",
    url: "https://woocommerce.com/products/shop-the-look-for-woocommerce",
    shot: "/images/projects/04-shop-the-look-pro.jpg",
    shotAlt: "Home page of Shop the Look Pro for WooCommerce",
    cover: "/images/04-shop-the-look-pro.jpeg",
  },
  {
    title: "JET The Agency",
    meta: "Events & exhibits · 2025",
    desc: "A website for a Las Vegas event production company and exhibit house that builds trade-show booths, galas and brand activations for corporate clients.",
    url: "https://jettheagency.com",
    shot: "/images/projects/05-jet-the-agency.jpg",
    shotAlt: "Home page of JET The Agency",
    cover: "/images/05-jet-the-agency.jpeg",
  },
  {
    title: "BizCode Tech",
    meta: "Business automation · 2025",
    desc: "A website for a Canadian consultancy that builds AI-driven workflows on tools such as monday.com, Make, Zapier and n8n.",
    url: "https://bizcodetech.ca",
    shot: "/images/projects/06-bizcode-tech.jpg",
    shotAlt: "Home page of BizCode Tech",
    cover: "/images/06-bizcode-tech.jpeg",
  },
  {
    title: "Street Soccer",
    meta: "Charity · 2024",
    desc: "A website for a charity that uses football to support vulnerable and disadvantaged people across Scotland and London.",
    url: "https://streetsoccer.org.uk",
    shot: "/images/projects/07-street-soccer.jpg",
    shotAlt: "Home page of Street Soccer",
    cover: "/images/07-street-soccer.jpeg",
  },
];

/** Closing card of the gallery. */
export const HOME_PROJECTS_END = {
  href: "/work",
  desc: "Sixteen live projects, mostly WordPress and WooCommerce, with Shopify and Laravel along the way.",
};
