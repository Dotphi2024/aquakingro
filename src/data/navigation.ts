export interface NavLink {
  label: string;
  href: string;
}

export const GOLD_SERIES_LINKS: NavLink[] = [
  { label: "Gold UV", href: "/gold-uv-uf.php" },
  { label: "Gold Aqua Crux", href: "/gold-aqua-crux.php" },
  { label: "Gold Grand +", href: "/gold-grand-plus.php" },
  { label: "Gold Alfa", href: "/gold-alfa.php" },
  { label: "Gold Aqua", href: "/gold-aqua.php" },
  { label: "Gold Aqua Eleven", href: "/gold-aqua-eleven.php" },
  { label: "Gold C9", href: "/gold-c9.php" },
];

export const DIAMOND_SERIES_LINKS: NavLink[] = [
  { label: "Diamond 9 ltr", href: "/diamond-nine-ltr.php" },
  { label: "Diamond Alfa", href: "/diamond-alfa.php" },
  { label: "Daiomnd 12 Ltr", href: "/diamond-twelve-ltr.php" },
  { label: "Diamond Legend", href: "/diamond-legend.php" },
  { label: "Diamond Multi Life", href: "/diamond-multi-life.php" },
  { label: "Diamond Regal", href: "/diamond-regal.php" },
  { label: "Daiomnd Duke", href: "/diamond-duck.php" },
];

export const COMMERCIAL_SERIES_LINKS: NavLink[] = [
  { label: "25ltr RO Plant", href: "/25-ltr-ro-plant.php" },
  { label: "50lph RO Plant", href: "/50-lph-ro-plant.php" },
];

export const FOOTER_QUICK_LINKS: NavLink[] = [
  { label: "About", href: "/about.php" },
  { label: "Products", href: "/gold-uv-uf.php" },
  { label: "Services", href: "/gold-uv-uf.php" },
  { label: "Gallery", href: "/gallery.php" },
  { label: "Contact", href: "/contact.php" },
  { label: "Products", href: "/gold-uv-uf.php" },
];

export const HERO_SLIDES: string[] = [
  "/assets/img/photos/banner1.jpg",
  "/assets/img/photos/banner2.jpg",
];

export interface HomeProductSlide {
  image: string;
  alt: string;
  label: string;
  href: string;
}

export const HOME_PRODUCT_SLIDES: HomeProductSlide[] = [
  {
    image: "/assets/img/products/home/diamond-alfa.jpg",
    alt: "hope-HasTech",
    label: "diamond alfa",
    href: "/diamond-alfa.php",
  },
  {
    image: "/assets/img/products/home/diamond-duke.jpg",
    alt: "hope-HasTech",
    label: "diamond duke",
    href: "/diamond-duck.php",
  },
  {
    image: "/assets/img/products/home/diamond-alfa.jpg",
    alt: "hope-HasTech",
    label: "diamond alfa",
    href: "/diamond-alfa.php",
  },
  {
    image: "/assets/img/products/home/diamond-legend.jpg",
    alt: "hope-HasTech",
    label: "diamond legend",
    href: "#",
  },
  {
    image: "/assets/img/products/home/diamond-multi-life.jpg",
    alt: "hope-HasTech",
    label: "diamond mult life",
    href: "#",
  },
  {
    image: "/assets/img/products/home/diamond-regal.jpg",
    alt: "hope-HasTech",
    label: "diamond regal",
    href: "#",
  },
  {
    image: "/assets/img/products/home/gold-alfa.jpg",
    alt: "hope-HasTech",
    label: "gold alfa",
    href: "#",
  },
  {
    image: "/assets/img/products/home/gold-aqua-crux.jpg",
    alt: "hope-HasTech",
    label: "gold aqua crux",
    href: "#",
  },
  {
    image: "/assets/img/products/home/gold-aqua-dream.jpg",
    alt: "hope-HasTech",
    label: "gold aqua dream",
    href: "#",
  },
  {
    image: "/assets/img/products/home/diamond-alfa.jpg",
    alt: "hope-HasTech",
    label: "diamond alfa",
    href: "#",
  },
];
