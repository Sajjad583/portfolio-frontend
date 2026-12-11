/* Projects shown on the Work page (and referenced by the Services case studies). Order matters: it sets the cover file
   names (01-…, 02-…) and the "01 / 16" counters. */

export type ProjectCategory = "websites" | "plugins" | "migrations";

export type Project = {
  /** Anchor id on the work page (other pages link to /work#slug) */
  slug: string;
  /** Project name */
  name: string;
  /** Filter categories */
  cat: ProjectCategory[];
  /** Short type label, e.g. "WooCommerce plugin" */
  meta: string;
  /** Launch year ("" when not shown) */
  year: string;
  /** Client / location line */
  where: string;
  /** Live site URL */
  url: string;
  /** Domain shown in the "Visit …" link */
  dom: string;
  /** Description */
  desc: string;
  tags: string[];
  /** Cover image extension (default "jpeg") */
  img?: string;
  /** Explicit cover image URL/path (e.g. set in the admin for a new project); overrides the numbered /images file */
  cover?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "cultured-magazine",
    name: "Cultured Magazine",
    cat: ["migrations", "websites"],
    meta: "Platform migration",
    year: "",
    where: "Art & culture magazine",
    url: "https://culturedmag.com",
    dom: "culturedmag.com",
    desc: "Moving an established art and culture magazine off a custom-built platform and onto WordPress, without losing a single article, subscriber or membership record.",
    tags: ["WordPress", "Migration", "Memberships", "Subscriptions"],
  },
  {
    slug: "sales-countdown-timer",
    name: "Sales Countdown Timer",
    cat: ["plugins"],
    meta: "WooCommerce plugin",
    year: "2022",
    where: "Addify · WooCommerce Marketplace",
    url: "https://woocommerce.com/products/product-sale-countdown",
    dom: "woocommerce.com",
    desc: "A commercial WooCommerce plugin for Addify that puts a sale countdown and a stock-sold progress bar on product pages, plus the product page that sells it.",
    tags: ["WooCommerce", "Plugin", "Product page"],
  },
  {
    slug: "guest-address-thank-you",
    name: "Guest Address Thank You",
    cat: ["plugins"],
    meta: "WooCommerce plugin",
    year: "2022",
    where: "Addify · Free plugin",
    url: "https://addify.store/product/woocommerce-guest-address-thank-you-page",
    dom: "addify.store",
    desc: "A free WooCommerce plugin for Addify that shows guest shoppers their billing and shipping addresses on the order Thank You page, plus the product page that presents it.",
    tags: ["WooCommerce", "Plugin", "Checkout"],
  },
  {
    slug: "shop-the-look-pro",
    name: "Shop the Look Pro",
    cat: ["plugins"],
    meta: "WooCommerce plugin",
    year: "2022",
    where: "Addify · WooCommerce Marketplace",
    url: "https://woocommerce.com/products/shop-the-look-for-woocommerce",
    dom: "woocommerce.com",
    desc: "A commercial WooCommerce plugin for Addify that lets shoppers buy a whole look (several linked products) straight from one product page, plus the product page that sells it.",
    tags: ["WooCommerce", "Plugin", "Bundles"],
  },
  {
    slug: "jet-the-agency",
    name: "JET The Agency",
    cat: ["websites"],
    meta: "Events & exhibits",
    year: "2025",
    where: "Las Vegas, US",
    url: "https://jettheagency.com",
    dom: "jettheagency.com",
    desc: "A website for a Las Vegas event production company and exhibit house that builds trade-show booths, galas and brand activations for corporate clients.",
    tags: ["WordPress build", "Custom theme", "Events"],
  },
  {
    slug: "bizcode-tech",
    name: "BizCode Tech",
    cat: ["websites"],
    meta: "Business automation",
    year: "2025",
    where: "Canada",
    url: "https://bizcodetech.ca",
    dom: "bizcodetech.ca",
    desc: "A website for a Canadian consultancy that builds AI-driven workflows on tools such as monday.com, Make, Zapier and n8n.",
    tags: ["Website", "Automation", "Consultancy"],
  },
  {
    slug: "street-soccer",
    name: "Street Soccer",
    cat: ["websites"],
    meta: "Charity",
    year: "2024",
    where: "Scotland & London, UK",
    url: "https://streetsoccer.org.uk",
    dom: "streetsoccer.org.uk",
    desc: "A website for a charity that uses football to support vulnerable and disadvantaged people across Scotland and London.",
    tags: ["Website", "Charity", "Nonprofit"],
  },
  {
    slug: "devprovider",
    name: "DevProvider",
    cat: ["websites"],
    meta: "IT staff augmentation",
    year: "2024",
    where: "Remote",
    url: "https://www.devprovider.com/",
    dom: "devprovider.com",
    desc: 'A lead-generation website for a company that supplies pre-vetted remote developers, with a three-step "Price your team" configurator that shows a live total.',
    tags: ["WordPress", "Elementor", "Configurator"],
  },
  {
    slug: "new-lanark-mill-hotel",
    name: "New Lanark Mill Hotel",
    cat: ["websites"],
    meta: "Hospitality",
    year: "2024",
    where: "Lanarkshire, Scotland",
    url: "https://newlanarkhotel.co.uk/",
    dom: "newlanarkhotel.co.uk",
    desc: "A website for a hotel inside the New Lanark UNESCO World Heritage Site, with rooms, cottages, dining, spa and weddings, and booking tabs that hand guests to Guestline.",
    tags: ["WordPress", "Hotel", "Booking widget"],
  },
  {
    slug: "golf-hire-ireland",
    name: "Golf Hire Ireland",
    cat: ["websites"],
    meta: "Rental e-commerce",
    year: "2024",
    where: "Dublin, Ireland",
    url: "https://golfhireireland.com/",
    dom: "golfhireireland.com",
    desc: "An online booking shop for a golf-club rental company: WooCommerce adapted for date-range rentals, with pickup and drop-off at Dublin Airport.",
    tags: ["WooCommerce", "Rentals", "Bookings"],
  },
  {
    slug: "predictive-recruitment-partners",
    name: "Predictive Recruitment Partners",
    cat: ["websites"],
    meta: "Recruitment",
    year: "2024",
    where: "Australia",
    url: "https://predictiverecruitment.partners/",
    dom: "predictiverecruitment.partners",
    desc: "A website and jobs board for an Australian retained-search firm, with applications that take a cover letter, résumé and a short assessment.",
    tags: ["WordPress", "Elementor", "Jobs board"],
  },
  {
    slug: "ferrox",
    name: "Ferrox",
    cat: ["websites"],
    meta: "Scrap metal & alloys",
    year: "2026",
    where: "Belgium",
    url: "https://ferrox.be/",
    dom: "ferrox.be",
    desc: "A bilingual Dutch and French website for a Belgian scrap metal and high-grade alloys trader that works with businesses, with a page for every material, service and sector pages, and quick requests by form or WhatsApp.",
    tags: ["WordPress", "Custom theme", "Multilingual"],
  },
  {
    slug: "corptrain",
    name: "Corporate Training",
    cat: ["websites"],
    meta: "Training & consulting",
    year: "2026",
    where: "Germany",
    url: "https://corptrain.de/",
    dom: "corptrain.de",
    desc: "A German and English website for a corporate training company, covering negotiation and communication trainings, AI workshops for businesses and negotiation consulting, with a free first-consultation request.",
    tags: ["German & English", "Lead generation", "Blog"],
  },
  {
    slug: "maverick-barbers",
    name: "Maverick Barbers",
    cat: ["websites"],
    meta: "Barber studios",
    year: "2026",
    where: "Canada",
    url: "https://maverickbarbers.com/",
    dom: "maverickbarbers.com",
    desc: "A Shopify website for a Canadian barber studio group with six studios from Toronto to Moncton, with a studio picker for booking, the service menu, barber profiles and an online boutique.",
    tags: ["Shopify", "Booking", "Online boutique"],
  },
  {
    slug: "ez-living",
    name: "EZ Living Home Care",
    cat: ["websites"],
    meta: "Home care",
    year: "2025",
    where: "New York, US",
    url: "https://ezlivingny.org/",
    dom: "ezlivingny.org",
    desc: "A WordPress website for a New York home care agency, with a page for each care service and waiver programme, an eligibility check, a Medicaid guide, locations and a care request form.",
    tags: ["WordPress", "Elementor", "Multilingual"],
  },
  {
    slug: "smart-print-packaging",
    name: "Smart Print Packaging",
    cat: ["websites"],
    meta: "Custom packaging",
    year: "2026",
    where: "USA",
    url: "https://smartprintpackaging.com/",
    dom: "smartprintpackaging.com",
    desc: "A WordPress website for a US custom printed boxes and packaging company, with product pages organised by industry, box style and material, a quick quote form and a five-step ordering guide.",
    tags: ["WordPress", "Elementor", "Quote requests"],
  },
];

/** Two-digit number used in cover names and counters: 0 → "01". */
export const pad2 = (n: number) => String(n).padStart(2, "0");

/**
 * Cover image path, e.g. /images/05-jet-the-agency.jpeg. An explicit `cover` wins; otherwise the number comes from the
 * project's position in the static PROJECTS list (by slug), so reordered API content keeps the right covers. A project
 * that is not in the static list and has no cover gets the first project's cover, never a broken image.
 */
export const projectCover = (p: Project): string => {
  if (p.cover) return p.cover;
  const i = PROJECTS.findIndex((q) => q.slug === p.slug);
  if (i < 0) return projectCover(PROJECTS[0]);
  return `/images/${pad2(i + 1)}-${p.slug}.${p.img ?? PROJECTS[i].img ?? "jpeg"}`;
};

/** Index of a project in `projects` by slug, or -1 when it is missing. */
export const projectIndex = (projects: Project[], slug: string) => projects.findIndex((p) => p.slug === slug);

export type WorkFilter = "all" | ProjectCategory;

/** Filter buttons on the work page, in order. */
export const WORK_FILTERS: { id: WorkFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "websites", label: "Websites" },
  { id: "plugins", label: "Plugins" },
  { id: "migrations", label: "Migrations" },
];

/** Number of projects in `projects` a filter shows. */
export const filterCount = (projects: Project[], f: WorkFilter) =>
  f === "all" ? projects.length : projects.filter((p) => p.cat.includes(f)).length;
