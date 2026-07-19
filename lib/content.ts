export type Flavour = { name: string; desc: string };

export const flavours: Flavour[] = [
  { name: "Jaffna Mango", desc: "Sun-ripened island fruit, whipped to silk" },
  { name: "Crème Ceylon", desc: "Spiced Ceylon milk, gently churned" },
  { name: "Pistachio", desc: "Roasted nut, folded through cream" },
  { name: "Swiss Chocolate", desc: "Single-origin cocoa, dark and slow" },
  { name: "Salted Caramel & Peanuts", desc: "Burnt sugar, sea salt, toasted peanut" },
  { name: "Strawberry & Rose", desc: "Dusty berries kissed with rose" },
  { name: "Matcha", desc: "Stone-ground green tea, quietly bitter" },
  { name: "French Vanilla", desc: "Madagascar bean, flecked and fragrant" },
  { name: "Mandarin Sorbet", desc: "Bright citrus — dairy-free" },
  { name: "Passion Fruit Sorbet", desc: "Tropical tang — dairy-free" },
  { name: "Milk Toffee", desc: "The Sri Lankan classic, caramelised" },
  { name: "Butterscotch", desc: "Golden, buttery, warm" },
];

export const approach = [
  { n: "01", h: "Real fruit, never powders", p: "We start with whole mangoes, berries and pods — never a premix." },
  { n: "02", h: "Small batches", p: "Traditionally churned in tiny batches for a denser, slower melt." },
  { n: "03", h: "Botanical infusions", p: "Herbs, spices and flowers steeped gently into a milk base." },
  { n: "04", h: "A homage to Ceylon", p: "Island flavours — Jaffna mango, Ceylon spice, king coconut." },
];

export const boutiques = ["Colombo 07", "Galle", "Kandy", "Negombo", "Islandwide"];

export const testimonials = [
  {
    stars: "★★★★★",
    quote: "An elegant, quietly luxurious way to end the evening. Our guests are still talking about it.",
    by: "Amara & Rehan · wedding at Mount Lavinia",
  },
  {
    stars: "★★★★★",
    quote: "The cart was styled to match our palette exactly. It became the centrepiece of the room.",
    by: "Serendib Events · corporate gala",
  },
  {
    stars: "★★★★★",
    quote: "Jaffna Mango tastes like a Sri Lankan summer. We order a box every single month.",
    by: "Nadia F. · Colombo 05",
  },
];

export type Product = {
  name: string;
  note: string;
  price: string;
  stars: string;
  reviews: string;
  img: string;
  tag?: string;
};

export const products: Product[] = [
  { name: "Vanilla Bean", note: "Madagascar vanilla, fine flecks", price: "Rs 1,290", stars: "★★★★★", reviews: "4.9 (128)", img: "/images/tub-vanilla.jpg", tag: "Bestseller" },
  { name: "Strawberry & Rose", note: "Dusty rose & summer berries", price: "Rs 1,290", stars: "★★★★★", reviews: "4.8 (96)", img: "/images/tub-strawberry.jpg" },
  { name: "Salted Caramel", note: "Burnt sugar & flaked salt", price: "Rs 1,390", stars: "★★★★★", reviews: "5.0 (204)", img: "/images/tub-caramel.jpg", tag: "New" },
];

export const boxFlavours = [
  "Jaffna Mango",
  "Crème Ceylon",
  "Pistachio",
  "Swiss Chocolate",
  "Salted Caramel",
  "Strawberry & Rose",
  "Matcha",
  "French Vanilla",
];

export const values = [
  { ic: "◍", h: "Small-batch", p: "Churned by hand in tiny batches, never mass-made." },
  { ic: "❀", h: "Natural ingredients", p: "Real fruit and single-origin cocoa. No shortcuts." },
  { ic: "❄", h: "Dry-ice delivery", p: "Packed cold and couriered across the island." },
];

export const salaBest = [
  { name: "Pistacchio", it: "roasted pistachio", img: "/images/macro-pistachio.jpg" },
  { name: "Fragola & Rosa", it: "strawberry & rose", img: "/images/macro-strawberry.jpg" },
  { name: "Cioccolato", it: "single-origin cocoa", img: "/images/macro-choc.jpg" },
  { name: "Mango di Jaffna", it: "island mango sorbet", img: "/images/macro-mango.jpg" },
  { name: "Caramello Salato", it: "salted caramel", img: "/images/macro-caramel.jpg" },
  { name: "Fior di Latte", it: "sweet milk, the classic", img: "/images/tub-vanilla.jpg" },
];

export const salaGallery = [
  { name: "Il Cono", it: "double scoop, house waffle", img: "/images/cone.jpg" },
  { name: "La Coppa", it: "pistachio in a footed coupe", img: "/images/d1-hero.jpg" },
  { name: "L'Affogato", it: "gelato drowned in espresso", img: "/images/d3-hero.jpg" },
  { name: "Il Sorbetto", it: "mango · pistachio · plum", img: "/images/d1-flatlay.jpg" },
  { name: "La Sala", it: "our gelateria in Colombo", img: "/images/interior.jpg" },
];

export const salaCategories = [
  { idx: "I", cat: "Classico", h: "The true taste of gelato.", it: "Cup, waffle or sugar cone.", p: "Choose your flavour and format — slow-churned each morning from real fruit and single-origin cocoa.", img: "/images/d1-flatlay.jpg" },
  { idx: "II", cat: "Affogato", h: "Gelato meets espresso.", it: "Two Italian classics, together.", p: "A scoop of fior di latte drowned in a rich shot of espresso, poured at the table.", img: "/images/d3-hero.jpg" },
  { idx: "III", cat: "Per la Casa", h: "Take the sala home.", it: "Pints, boxes & gifts.", p: "Choose two to four flavours in a keepsake box, packed in dry ice and sent across the island.", img: "/images/giftbox.jpg" },
];
