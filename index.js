const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const CATEGORY_LABELS = {
  fashion: "Fashion & Apparel",
  footwear: "Footwear",
  bags: "Luxury Bags",
  watches: "Watches & Jewellery",
  gaming: "Gaming & Audio",
  home: "Home & Living"
};

const VARIANT_PRESETS = {
  apparel: { label: "Select Size", options: ["S", "M", "L", "XL"] },
  shoes: { label: "Select UK Size", options: ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9", "UK 10"] },
  heels: { label: "Select UK Size", options: ["UK 4", "UK 5", "UK 6", "UK 7", "UK 8"] },
  bags: { label: "Finish", options: ["Standard Dustbag", "Gift Wrapped"] },
  watches: { label: "Presentation", options: ["Standard Box", "Luxury Gift Box"] },
  gaming: { label: "Edition", options: ["Standard Pack", "1-Year Care+"] },
  home: { label: "Plug Type", options: ["UK 3-Pin", "EU Adapter Incl."] }
};

const PRODUCTS = [
  // Fashion & Apparel (19)
  {
    id: "f-01", name: "Essential Oversized White Tee", category: "fashion", price: 16.00, oldPrice: 22.00,
    img: "img-1424.jpg", rating: 4.8, reviews: 142, badge: "Hot", cover: true, variantType: "apparel",
    desc: "Heavyweight 240gsm combed cotton tee cut in a relaxed boxy silhouette for effortless everyday layering."
  },
  {
    id: "f-02", name: "Relaxed Drop-Shoulder White Tee", category: "fashion", price: 18.00,
    img: "img-1425.jpg", rating: 4.7, reviews: 89, variantType: "apparel",
    desc: "Breathable studio-grade jersey crewneck with structured ribbing and a clean modern drape."
  },
  {
    id: "f-03", name: "Classic Everyday White Tee & Cap Edit", category: "fashion", price: 15.00,
    img: "img-1426.jpg", rating: 4.6, reviews: 64, variantType: "apparel",
    desc: "Crisp staple white t-shirt tailored for smart-casual pairings from studio to street."
  },
  {
    id: "f-04", name: "Classic Crimson Crewneck T-Shirt", category: "fashion", price: 12.00, oldPrice: 16.00,
    img: "img-1427.jpg", rating: 4.4, reviews: 73, badge: "Save", variantType: "apparel",
    desc: "Vibrant crimson pure-cotton crew tee with pre-shrunk finish and soft-touch feel."
  },
  {
    id: "f-05", name: "Royal Cobalt Heavyweight Cotton Tee", category: "fashion", price: 12.00,
    img: "img-1428.jpg", rating: 4.5, reviews: 58, variantType: "apparel",
    desc: "Rich cobalt blue everyday crewneck built with double-needle stitched hems for lasting shape."
  },
  {
    id: "f-06", name: "Blush Pink Heritage Knit Polo", category: "fashion", price: 22.00,
    img: "img-1430.jpg", rating: 4.8, reviews: 95, badge: "Popular", variantType: "apparel",
    desc: "Tailored piqué cotton polo shirt in soft blush pink with signature chest embroidery."
  },
  {
    id: "f-07", name: "Jet Black Tipped-Collar Piqué Polo", category: "fashion", price: 20.00,
    img: "img-1431.jpg", rating: 4.6, reviews: 77, variantType: "apparel",
    desc: "Sleek black knit polo detailed with crisp twin-stripe collar and sleeve tipping."
  },
  {
    id: "f-08", name: "Charcoal Fleece Tracksuit Set", category: "fashion", price: 48.00, oldPrice: 58.00,
    img: "hoodie-male.jpg", rating: 4.9, reviews: 164, badge: "Bestseller", cover: true, variantType: "apparel",
    desc: "Two-piece brushed fleece pullover hoodie and tapered joggers crafted for warmth and street polish."
  },
  {
    id: "f-09", name: "Sage Zip Hoodie & Fleece Shorts Set", category: "fashion", price: 38.00,
    img: "hoodie-2.jpg", rating: 4.8, reviews: 112, badge: "New", variantType: "apparel",
    desc: "Relaxed sage-green full-zip hoodie paired with drawstring lounge shorts in soft loop-back cotton."
  },
  {
    id: "f-10", name: "Slate Navy Full-Zip Hoodie & Jogger Set", category: "fashion", price: 46.00,
    img: "hoodie-3.jpg", rating: 4.7, reviews: 81, variantType: "apparel",
    desc: "Deep slate navy zip-through tracksuit with cuffed ankles and spacious kangaroo pockets."
  },
  {
    id: "f-11", name: "Ash Grey Zip Hoodie & Shorts Co-ord", category: "fashion", price: 36.00,
    img: "hoodie-4.jpg", rating: 4.6, reviews: 53, variantType: "apparel",
    desc: "Minimalist ash-grey fleece set featuring an oversized zip jacket and above-knee sweat shorts."
  },
  {
    id: "f-12", name: "Classic Mid-Wash Straight-Leg Jeans", category: "fashion", price: 34.00,
    img: "trouser-male.jpg", rating: 4.6, reviews: 69, variantType: "apparel",
    desc: "Durable 12oz indigo denim cut in a timeless straight leg with contrast tobacco stitching."
  },
  {
    id: "f-13", name: "Vintage Indigo Relaxed Straight Jeans", category: "fashion", price: 36.00,
    img: "baggy-male.jpg", rating: 4.7, reviews: 94, variantType: "apparel",
    desc: "Mid-rise five-pocket jeans washed for an authentic vintage fade and easy everyday comfort."
  },
  {
    id: "f-14", name: "Olive-Wash Wide-Leg Baggy Jeans", category: "fashion", price: 42.00,
    img: "human-baggy.jpg", rating: 4.8, reviews: 108, badge: "Trending", cover: true, variantType: "apparel",
    desc: "Statement wide-leg skate denim with subtle olive-tinted vintage wash and relaxed puddle hem."
  },
  {
    id: "f-15", name: "Ice-Wash Loose Carpenter Jeans", category: "fashion", price: 39.00,
    img: "img-1437.jpg", rating: 4.7, reviews: 62, cover: true, variantType: "apparel",
    desc: "Light-wash loose-fit denim built with roomy thighs and clean street-ready drape."
  },
  {
    id: "f-16", name: "Sky-Wash Wide-Leg Studio Denim", category: "fashion", price: 39.00,
    img: "img-1438.jpg", rating: 4.6, reviews: 57, cover: true, variantType: "apparel",
    desc: "Soft sky-blue wide-cut trousers offering effortless movement and crisp vertical lines."
  },
  {
    id: "f-17", name: "Black Leather Moto Jacket", category: "fashion", price: 68.00, oldPrice: 85.00,
    img: "jacket.jpg", rating: 5.0, reviews: 215, badge: "Bestseller", variantType: "apparel",
    desc: "Supple matte-black moto jacket featuring stand collar, twin zip chest pockets, and ribbed cuffs."
  },
  {
    id: "f-18", name: "Sand Stone Harrington Zip Jacket", category: "fashion", price: 58.00,
    img: "human-jacket.jpg", rating: 4.9, reviews: 104, badge: "New", cover: true, variantType: "apparel",
    desc: "Structured stone-beige collared blouson with concealed pockets and smooth metallic zip closure."
  },
  {
    id: "f-19", name: "Distressed Patchwork Denim Chore Jacket", category: "fashion", price: 64.00,
    img: "jacket-5.jpg", rating: 4.8, reviews: 78, badge: "Limited", variantType: "apparel",
    desc: "Artisan distressed denim workwear coat topped with a rich dark corduroy collar and utility pockets."
  },

  // Footwear (11)
  {
    id: "s-01", name: "Neon Volt Texture Court Sneakers", category: "footwear", price: 54.00, oldPrice: 65.00,
    img: "shoe-1.jpg", rating: 4.8, reviews: 131, badge: "Hot", variantType: "shoes",
    desc: "Electric volt-green low-top court trainers with sculpted traction midsole and textured upper."
  },
  {
    id: "s-02", name: "Midnight Cobalt High-Top Trainers", category: "footwear", price: 49.00,
    img: "shoe-2.jpg", rating: 4.7, reviews: 98, variantType: "shoes",
    desc: "Supportive high-top mesh basketball trainers in black and cobalt blue with cushioned ankle collar."
  },
  {
    id: "s-03", name: "Iridescent Obsidian Honeycomb Sneakers", category: "footwear", price: 62.00,
    img: "shoe-3.jpg", rating: 4.9, reviews: 116, badge: "New", variantType: "shoes",
    desc: "Futuristic performance sneakers boasting iridescent teal-obsidian honeycomb side cages and grippy sole."
  },
  {
    id: "s-04", name: "Slate & Cloud Cushioned Running Trainers", category: "footwear", price: 44.00,
    img: "shoe-4.jpg", rating: 4.5, reviews: 74, variantType: "shoes",
    desc: "Featherweight slate-grey everyday runners engineered with high-rebound foam midsoles."
  },
  {
    id: "s-05", name: "All-Terrain Waterproof Trail Trekking Shoes", category: "footwear", price: 58.00,
    img: "shoe-5.jpg", rating: 4.8, reviews: 87, variantType: "shoes",
    desc: "Rugged waterproof hiking shoes featuring deep-lugged rubber outsoles and reinforced toe bumpers."
  },
  {
    id: "s-06", name: "Metallic Silver Mesh Retro Runners", category: "footwear", price: 65.00,
    img: "shoe-6.jpg", rating: 4.9, reviews: 149, badge: "Trending", cover: true, variantType: "shoes",
    desc: "Y2K-inspired silver metallic and breathable mesh lifestyle runners built for all-day comfort."
  },
  {
    id: "s-07", name: "Square-Toe Black Buckle Block Heels", category: "footwear", price: 42.00,
    img: "shoe-f1.jpg", rating: 4.8, reviews: 92, variantType: "heels",
    desc: "Chic square-toe leather pumps elevated on a comfortable walkable block heel with tonal buckle."
  },
  {
    id: "s-08", name: "Pointed Gold-Bit Stiletto Evening Pumps", category: "footwear", price: 52.00,
    img: "shoe-f2.jpg", rating: 4.9, reviews: 121, badge: "Luxury", variantType: "heels",
    desc: "Sharp pointed-toe black leather stilettos finished with an opulent brushed-gold horsebit clasp."
  },
  {
    id: "s-09", name: "Patent Black Platform Mary Jane Heels", category: "footwear", price: 48.00,
    img: "shoe-f3.jpg", rating: 4.7, reviews: 67, variantType: "heels",
    desc: "Bold high-shine patent Mary Jane platforms featuring a buckled instep strap and chunky block heel."
  },
  {
    id: "s-10", name: "Ivory Floral Lace Pointed Slingback Heels", category: "footwear", price: 55.00,
    img: "shoe-f4.jpg", rating: 4.9, reviews: 84, badge: "Occasion", variantType: "heels",
    desc: "Delicate ivory floral-lace slingback heels designed for weddings, galas, and summer evenings."
  },
  {
    id: "s-11", name: "Glossy Noir Patent Stiletto Pumps", category: "footwear", price: 49.00,
    img: "shoe-f5.jpg", rating: 4.8, reviews: 110, variantType: "heels",
    desc: "Timeless mirror-gloss black patent pumps with padded leather insoles and sleek 10cm stiletto heel."
  },

  // Luxury Bags (3)
  {
    id: "b-01", name: "Structured Noir Canvas & Leather Tote", category: "bags", price: 58.00,
    img: "bag-f1.jpg", rating: 4.9, reviews: 134, variantType: "bags",
    desc: "Spacious structured carryall blending durable matte-black canvas with full-grain leather straps."
  },
  {
    id: "b-02", name: "Black Saddle Crossbody Bag", category: "bags", price: 84.00, oldPrice: 98.00,
    img: "bag-f2.jpg", rating: 5.0, reviews: 189, badge: "Luxury", variantType: "bags",
    desc: "Iconic curved saddle silhouette in pebbled black leather with antique gold-tone hardware."
  },
  {
    id: "b-03", name: "Heritage Monogram Tan & Espresso Satchel", category: "bags", price: 92.00,
    img: "bag-f3.jpg", rating: 4.9, reviews: 156, badge: "Bestseller", variantType: "bags",
    desc: "Two-tone monogrammed satchel featuring a polished push-lock clasp, top handle, and crossbody strap."
  },

  // Watches & Fine Jewellery (14)
  {
    id: "w-01", name: "Moonphase Chronograph Leather Watch", category: "watches", price: 89.00, oldPrice: 110.00,
    img: "watch-1.jpg", rating: 4.8, reviews: 147, badge: "Save", variantType: "watches",
    desc: "Open-heart mechanical-style dial with moonphase indicator, tachymeter bezel, and alligator-grain strap."
  },
  {
    id: "w-02", name: "Ice-Blue Fluted Steel Watch", category: "watches", price: 125.00,
    img: "watch-2.jpg", rating: 5.0, reviews: 203, badge: "Premium", variantType: "watches",
    desc: "Sunburst glacier-blue dial framed by a diamond-cut fluted bezel and polished presidential steel link bracelet."
  },
  {
    id: "w-03", name: "Brushed Steel Aviator Black-Dial Watch", category: "watches", price: 115.00,
    img: "watch-3.jpg", rating: 4.9, reviews: 118, variantType: "watches",
    desc: "Crisp aviation-inspired black numeral dial housed in brushed 316L stainless steel with luminous hands."
  },
  {
    id: "w-04", name: "18K Gold-Tone Nautical Bezel Watch", category: "watches", price: 135.00,
    img: "watch-4.jpg", rating: 4.9, reviews: 96, badge: "Luxury", variantType: "watches",
    desc: "Warm 18K gold-plated sport-luxury timepiece featuring a crisp white dial, date cyclops, and relief bezel."
  },
  {
    id: "w-05", name: "Two-Tone Sunburst Slate Steel Watch", category: "watches", price: 129.00,
    img: "watch-5.jpg", rating: 4.9, reviews: 109, variantType: "watches",
    desc: "Sophisticated two-tone steel and gold-bezel dress watch with anthracite sunburst dial and baton markers."
  },
  {
    id: "w-06", name: "Curb-Link Engraved Steel ID Bracelet", category: "watches", price: 24.00,
    img: "brac-1.jpg", rating: 4.7, reviews: 88, variantType: "watches",
    desc: "Polished stainless-steel heavy curb chain bracelet anchored by a sleek engravable identity bar."
  },
  {
    id: "w-07", name: "Grey Map-Jasper Stone Beaded Bracelet", category: "watches", price: 18.00,
    img: "brac-2.jpg", rating: 4.6, reviews: 59, variantType: "watches",
    desc: "Hand-strung natural grey jasper beads accented with sterling spacer rings and artisan centerpiece bead."
  },
  {
    id: "w-08", name: "Braided Leather Custom-Clasp Bracelet Duo", category: "watches", price: 28.00,
    img: "brac-3.jpg", rating: 4.8, reviews: 102, variantType: "watches",
    desc: "Supple woven calfskin leather wristwear in espresso and onyx paired with magnetic brushed-steel clasps."
  },
  {
    id: "w-09", name: "Sterling Silver Foxtail Chain Bracelet", category: "watches", price: 32.00,
    img: "brac-4.jpg", rating: 4.8, reviews: 76, variantType: "watches",
    desc: "Diamond-cut sterling silver woven foxtail chain secured with a classic lobster-claw clasp."
  },
  {
    id: "w-10", name: "Woven Sterling Silver Statement Cuff", category: "watches", price: 45.00,
    img: "brac-5.jpg", rating: 4.9, reviews: 91, badge: "Artisan", variantType: "watches",
    desc: "Heavy-gauge braided 925 sterling silver cuff bracelet finished with a secure engraved box lock."
  },
  {
    id: "w-11", name: "Gemstone Beaded Gold Hoop Trio", category: "watches", price: 21.00,
    img: "jew-1.jpg", rating: 4.7, reviews: 83, variantType: "watches",
    desc: "Set of three delicate gold-plated hoop earrings hand-beaded with garnet, rose quartz, and moss agate."
  },
  {
    id: "w-12", name: "24-Piece Gold Layered Necklace & Ring Suite", category: "watches", price: 34.00,
    img: "jew-2.jpg", rating: 4.9, reviews: 165, badge: "Value Set", variantType: "watches",
    desc: "Complete gold-plated jewellery wardrobe including herringbone chains, sculptural hoops, bangles, and stacking rings."
  },
  {
    id: "w-13", name: "Crystal Halo Gold Cocktail Ring Quartet", category: "watches", price: 26.00,
    img: "jew-4.jpg", rating: 4.8, reviews: 79, variantType: "watches",
    desc: "Four radiant cubic-zirconia halo and solitaire statement rings set in warm 18K gold-tone plating."
  },
  {
    id: "w-14", name: "Regal Tear-Drop Crystal Bridal Jewellery Set", category: "watches", price: 48.00,
    img: "jew-5.jpg", rating: 4.9, reviews: 114, badge: "Evening", variantType: "watches",
    desc: "Showstopping crystal collar necklace, matching cuff ring, and stud earrings for red-carpet occasions."
  },

  // Gaming & Audio (17)
  {
    id: "g-01", name: "PlayStation Collector Console Bundle", category: "gaming", price: 249.00, oldPrice: 299.00,
    img: "ps-1.jpg", rating: 4.9, reviews: 184, badge: "Flash Deal", variantType: "gaming",
    desc: "Tested and warrantied PlayStation Collector & DualShock Wireless bundle ready for instant plug-and-play."
  },
  {
    id: "g-02", name: "PlayStation 5 Slim Disc & DualSense Bundle", category: "gaming", price: 449.00,
    img: "ps-2.jpg", rating: 5.0, reviews: 268, badge: "Top Pick", variantType: "gaming",
    desc: "Ultra-fast SSD next-gen PlayStation 5 console complete with haptic DualSense wireless controller."
  },
  {
    id: "g-03", name: "PlayStation 5 Pro Finned Edition", category: "gaming", price: 599.00,
    img: "ps-3.jpg", rating: 5.0, reviews: 141, badge: "Pro", variantType: "gaming",
    desc: "Flagship high-framerate PlayStation 5 Pro console engineered for ray-traced 4K gameplay."
  },
  {
    id: "g-04", name: "PlayStation 5 Ambient Blue Room Bundle", category: "gaming", price: 469.00,
    img: "ps-4.jpg", rating: 4.8, reviews: 92, variantType: "gaming",
    desc: "Complete living-room PS5 console and DualSense controller setup built for cinematic immersion."
  },
  {
    id: "g-05", name: "PlayStation 5 Studio Console & Pad", category: "gaming", price: 459.00,
    img: "img-1537.jpg", rating: 4.9, reviews: 115, variantType: "gaming",
    desc: "Sleek vertical-stand PS5 console paired with DualSense adaptive-trigger wireless gamepad."
  },
  {
    id: "g-06", name: "PlayStation 5 Disc Drive Starter Pack", category: "gaming", price: 439.00,
    img: "img-1539.jpg", rating: 4.8, reviews: 76, variantType: "gaming",
    desc: "PlayStation 5 Disc Edition with 4K UHD Blu-ray drive and precision wireless controller."
  },
  {
    id: "g-07", name: "PlayStation 5 White Edition Complete Set", category: "gaming", price: 445.00,
    img: "img-1542.jpg", rating: 4.9, reviews: 132, variantType: "gaming",
    desc: "Factory-sealed white PS5 Slim console bundled with DualSense pad and high-speed HDMI cable."
  },
  {
    id: "g-08", name: "PlayStation 5 Slim Compact Console Bundle", category: "gaming", price: 429.00,
    img: "img-1543.jpg", rating: 4.8, reviews: 98, variantType: "gaming",
    desc: "Space-saving PS5 Slim chassis delivering 1TB internal storage and lightning-fast load times."
  },
  {
    id: "g-09", name: "GO PLAY Foldable Dual-Screen Handheld", category: "gaming", price: 149.00, oldPrice: 179.00,
    img: "img-1527.jpg", rating: 4.8, reviews: 84, badge: "New", variantType: "gaming",
    desc: "Pocketable clamshell retro & cloud handheld console with vibrant widescreen display and dual hall-effect sticks."
  },
  {
    id: "g-10", name: "Stealth Pro Wireless Gaming Headset", category: "gaming", price: 79.00,
    img: "game-1.jpg", rating: 4.8, reviews: 119, variantType: "gaming",
    desc: "Low-latency 2.4GHz wireless gaming headset with flip-to-mute boom mic and memory-foam ear cushions."
  },
  {
    id: "g-11", name: "Matte-Black Hyper-Comfort Wireless Headset", category: "gaming", price: 64.00,
    img: "game-2.jpg", rating: 4.7, reviews: 97, variantType: "gaming",
    desc: "Signature ultra-plush acoustic headset tuned for crisp spatial footsteps and marathon comfort."
  },
  {
    id: "g-12", name: "Pulse-Style Charcoal Wireless Headset", category: "gaming", price: 74.00,
    img: "game-3.jpg", rating: 4.9, reviews: 143, badge: "PS5 Ready", variantType: "gaming",
    desc: "3D-Audio tuned PlayStation-inspired wireless headset featuring retractable mic and USB-C fast charge."
  },
  {
    id: "g-13", name: "Pro-X Studio Tournament Esports Headset", category: "gaming", price: 85.00,
    img: "img-1528.jpg", rating: 4.9, reviews: 162, variantType: "gaming",
    desc: "Aluminum-fork esports headset with broadcast-grade detachable voice mic and 50mm neodymium drivers."
  },
  {
    id: "g-14", name: "Minimalist Acoustic Wireless Headphones", category: "gaming", price: 95.00,
    img: "img-1529.jpg", rating: 4.8, reviews: 108, badge: "Hi-Fi", variantType: "gaming",
    desc: "Audiophile-grade matte-black wireless over-ear headphones with fabric headband and 45-hour battery."
  },
  {
    id: "g-15", name: "Crimson-Glow Bass Surround Gaming Headset", category: "gaming", price: 42.00,
    img: "img-1530.jpg", rating: 4.6, reviews: 125, variantType: "gaming",
    desc: "Dynamic red LED surround gaming headset delivering punchy bass and noise-isolating leatherette pads."
  },
  {
    id: "g-16", name: "Arctic White Low-Latency Wireless Headset", category: "gaming", price: 69.00,
    img: "img-1533.jpg", rating: 4.8, reviews: 93, variantType: "gaming",
    desc: "Lightweight arctic-white wireless headset built for PC and PlayStation with crystal-clear chat balance."
  },
  {
    id: "g-17", name: "Pastel Lavender Pro Wired Gaming Headset", category: "gaming", price: 38.00,
    img: "img-1535.jpg", rating: 4.7, reviews: 71, variantType: "gaming",
    desc: "Stylish pastel-lavender cross-platform headset with braided cable and precision omnidirectional mic."
  },

  // Home & Living (3)
  {
    id: "h-01", name: "Hoffmans Crimson 1.8L Electric Kettle", category: "home", price: 26.00, oldPrice: 32.00,
    img: "img-1506.jpg", rating: 4.8, reviews: 158, badge: "Home Hit", variantType: "home",
    desc: "Fast-boil brushed crimson stainless-steel kettle with 360-degree swivel base and auto shut-off safety."
  },
  {
    id: "h-02", name: "Pro-Elec Remote Oscillating Wall & Desk Fan", category: "home", price: 38.00,
    img: "img-1510.jpg", rating: 4.7, reviews: 86, variantType: "home",
    desc: "Whisper-quiet 16-inch oscillating fan with digital timer, natural breeze mode, and wireless remote control."
  },
  {
    id: "h-03", name: "4-Speed USB Rechargeable Desk Fan", category: "home", price: 29.00,
    img: "img-1514.jpg", rating: 4.6, reviews: 104, variantType: "home",
    desc: "Portable foldable desk fan offering 4 whisper-quiet wind speeds and integrated warm ambient night-light."
  }
];

const ANNOUNCEMENTS = [
  "Free Express UK Delivery on orders over <strong>&pound;50</strong> &bull; Use code <strong>NICKY10</strong> for 10% off",
  "New 2026 Drop: <strong>67 Curated Essentials</strong> across Fashion, Watches, Gaming &amp; Home",
  "Flash Offer: Save <strong>&pound;50</strong> on the PlayStation Collector Console Bundle today!"
];

const PROMO_CODES = {
  NICKY10: { rate: 0.10, label: "NICKY10 (10% Off)" },
  VIP20: { rate: 0.20, label: "VIP20 (20% Off)" }
};

const STORAGE_CART = "nicky_store_cart_v2";
const STORAGE_WISH = "nicky_store_wish_v2";

let state = {
  filter: "all",
  search: "",
  sort: "featured",
  promo: null,
  cart: [],
  wishlist: [],
  qvProduct: null,
  qvVariant: "",
  qvQty: 1
};

try {
  const validIds = new Set(PRODUCTS.map((p) => p.id));
  const rawCart = JSON.parse(localStorage.getItem(STORAGE_CART) || "[]");
  const rawWish = JSON.parse(localStorage.getItem(STORAGE_WISH) || "[]");
  state.cart = Array.isArray(rawCart)
    ? rawCart.filter((item) => item && validIds.has(item.id) && Number(item.qty) > 0)
    : [];
  state.wishlist = Array.isArray(rawWish) ? rawWish.filter((id) => validIds.has(id)) : [];
} catch {
  state.cart = [];
  state.wishlist = [];
}

const toastEl = $("#toast");
let toastTimer = null;

function notify(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2500);
}

function saveStorage() {
  try {
    localStorage.setItem(STORAGE_CART, JSON.stringify(state.cart));
    localStorage.setItem(STORAGE_WISH, JSON.stringify(state.wishlist));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

function buildStarsFragment(rating) {
  const frag = document.createDocumentFragment();
  for (let i = 1; i <= 5; i++) {
    const img = document.createElement("img");
    img.alt = "";
    if (rating >= i - 0.15) {
      img.src = "star-fill.png";
    } else if (rating >= i - 0.65) {
      img.src = "star-half-line.png";
    } else {
      img.src = "star-line.png";
    }
    frag.appendChild(img);
  }
  return frag;
}

function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const matchesCat = state.filter === "all" || p.category === state.filter;
    const matchesQuery =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.desc.toLowerCase().includes(query) ||
      CATEGORY_LABELS[p.category].toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  switch (state.sort) {
    case "price-asc":
      list = [...list].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list = [...list].sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      break;
    case "name-asc":
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      break;
  }
  return list;
}

function renderCatalog() {
  const grid = $("#productGrid");
  const emptyBox = $("#emptyCatalog");
  const statusEl = $("#catalogStatus");
  const resetBtn = $("#resetFiltersBtn");
  const list = getFilteredProducts();

  grid.replaceChildren();
  statusEl.innerHTML = `Showing <strong>${list.length}</strong> of <strong>${PRODUCTS.length}</strong> products`;
  resetBtn.hidden = state.filter === "all" && !state.search.trim() && state.sort === "featured";
  emptyBox.hidden = list.length > 0;

  const frag = document.createDocumentFragment();
  list.forEach((product) => {
    const isWished = state.wishlist.includes(product.id);
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.id = product.id;

    const media = document.createElement("div");
    media.className = `product-media${product.cover ? " cover-fit" : ""}`;
    media.addEventListener("click", (e) => {
      if (!e.target.closest(".float-icon-btn")) openQuickView(product.id);
    });

    if (product.badge) {
      const badge = document.createElement("span");
      badge.className = "badge";
      if (product.badge === "Luxury" || product.badge === "Premium" || product.badge === "Pro") {
        badge.classList.add("badge-gold");
      } else if (product.badge === "New" || product.badge === "Limited") {
        badge.classList.add("badge-dark");
      }
      badge.textContent = product.badge;
      media.appendChild(badge);
    }

    const floatActions = document.createElement("div");
    floatActions.className = "card-float-actions";

    const wishBtn = document.createElement("button");
    wishBtn.type = "button";
    wishBtn.className = `float-icon-btn${isWished ? " is-wished" : ""}`;
    wishBtn.setAttribute("aria-label", isWished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`);
    wishBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="${isWished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
    wishBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWishlist(product.id);
    });
    floatActions.appendChild(wishBtn);
    media.appendChild(floatActions);

    const img = document.createElement("img");
    img.src = product.img;
    img.alt = product.name;
    img.loading = "lazy";
    media.appendChild(img);

    const qvPill = document.createElement("button");
    qvPill.type = "button";
    qvPill.className = "quick-view-pill";
    qvPill.textContent = "Quick View";
    qvPill.addEventListener("click", (e) => {
      e.stopPropagation();
      openQuickView(product.id);
    });
    media.appendChild(qvPill);

    const body = document.createElement("div");
    body.className = "product-body";

    const catEl = document.createElement("span");
    catEl.className = "product-cat";
    catEl.textContent = CATEGORY_LABELS[product.category];

    const titleEl = document.createElement("h3");
    titleEl.textContent = product.name;
    titleEl.addEventListener("click", () => openQuickView(product.id));

    const ratingRow = document.createElement("div");
    ratingRow.className = "rating-row";
    const stars = document.createElement("div");
    stars.className = "rating";
    stars.setAttribute("aria-label", `Rated ${product.rating} out of 5`);
    stars.appendChild(buildStarsFragment(product.rating));
    const revSpan = document.createElement("span");
    revSpan.className = "review-count";
    revSpan.textContent = `(${product.reviews})`;
    ratingRow.append(stars, revSpan);

    const footer = document.createElement("div");
    footer.className = "product-footer";

    const priceGroup = document.createElement("div");
    priceGroup.className = "price-group";
    const priceEl = document.createElement("span");
    priceEl.className = "price";
    priceEl.textContent = `£${product.price.toFixed(2)}`;
    priceGroup.appendChild(priceEl);
    if (product.oldPrice) {
      const oldEl = document.createElement("del");
      oldEl.className = "old-price";
      oldEl.textContent = `£${product.oldPrice.toFixed(2)}`;
      priceGroup.appendChild(oldEl);
    }

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "add-btn";
    addBtn.textContent = "Add to Bag";
    addBtn.addEventListener("click", () => {
      const defaultOpt = VARIANT_PRESETS[product.variantType].options[0];
      addToCart(product.id, defaultOpt, 1);
      addBtn.textContent = "Added ✓";
      addBtn.classList.add("added");
      setTimeout(() => {
        addBtn.textContent = "Add to Bag";
        addBtn.classList.remove("added");
      }, 950);
    });

    footer.append(priceGroup, addBtn);
    body.append(catEl, titleEl, ratingRow, footer);
    card.append(media, body);
    frag.appendChild(card);
  });

  grid.appendChild(frag);
}

// Cart Logic
function addToCart(productId, variant, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId && item.variant === variant);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, variant, qty });
  }
  saveStorage();
  renderCart();
  notify(`Added "${product.name}" to bag`);
}

function renderCart() {
  const listEl = $("#cartItems");
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  $("#cartCount").textContent = totalQty;
  $("#cartDrawerCount").textContent = totalQty;

  // Free shipping progress (£50 threshold)
  const threshold = 50;
  const pct = Math.min(100, (subtotal / threshold) * 100);
  $("#shippingFill").style.width = `${pct}%`;
  if (subtotal >= threshold) {
    $("#shippingText").innerHTML = "Unlocked! You qualify for <strong>Free Express Delivery</strong>";
  } else if (subtotal === 0) {
    $("#shippingText").innerHTML = "Add <strong>&pound;50.00</strong> more for <strong>Free Express Delivery</strong>";
  } else {
    $("#shippingText").innerHTML = `Add <strong>&pound;${(threshold - subtotal).toFixed(2)}</strong> more for <strong>Free Express Delivery</strong>`;
  }

  const discountRate = state.promo ? state.promo.rate : 0;
  const discountAmt = subtotal * discountRate;
  const afterDiscount = subtotal - discountAmt;
  const shippingCost = subtotal === 0 || subtotal >= threshold ? 0 : 4.99;
  const total = afterDiscount + shippingCost;

  $("#cartSubtotal").textContent = `£${subtotal.toFixed(2)}`;
  $("#discountRow").hidden = !state.promo || subtotal === 0;
  if (state.promo) {
    $("#promoCodeLabel").textContent = state.promo.label;
    $("#cartDiscount").textContent = `-£${discountAmt.toFixed(2)}`;
  }
  $("#cartShipping").textContent = shippingCost === 0 ? "FREE" : `£${shippingCost.toFixed(2)}`;
  $("#cartTotal").textContent = `£${total.toFixed(2)}`;
  $("#checkoutSummaryTotal").textContent = `£${total.toFixed(2)}`;
  $("#checkoutSummaryItems").textContent = `${totalQty} item${totalQty === 1 ? "" : "s"}`;

  listEl.replaceChildren();
  if (!state.cart.length) {
    listEl.innerHTML = `<div class="drawer-empty-box"><img src="shopping-cart-2-line.png" alt="" width="36" height="36"><p>Your shopping bag is currently empty.</p></div>`;
    return;
  }

  state.cart.forEach((item, idx) => {
    const p = PRODUCTS.find((prod) => prod.id === item.id);
    if (!p) return;

    const row = document.createElement("div");
    row.className = "cart-item";

    const img = document.createElement("img");
    img.src = p.img;
    img.alt = p.name;

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const h4 = document.createElement("h4");
    h4.textContent = p.name;

    const meta = document.createElement("div");
    meta.className = "cart-item-meta";
    meta.textContent = `${item.variant} • £${p.price.toFixed(2)}`;

    const controls = document.createElement("div");
    controls.className = "cart-item-controls";

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "mini-qty-btn";
    minusBtn.textContent = "−";
    minusBtn.setAttribute("aria-label", "Decrease quantity");
    minusBtn.addEventListener("click", () => {
      if (item.qty > 1) {
        item.qty--;
      } else {
        state.cart.splice(idx, 1);
      }
      saveStorage();
      renderCart();
    });

    const qtySpan = document.createElement("span");
    qtySpan.textContent = item.qty;

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.className = "mini-qty-btn";
    plusBtn.textContent = "+";
    plusBtn.setAttribute("aria-label", "Increase quantity");
    plusBtn.addEventListener("click", () => {
      item.qty++;
      saveStorage();
      renderCart();
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-item";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => {
      state.cart.splice(idx, 1);
      saveStorage();
      renderCart();
    });

    controls.append(minusBtn, qtySpan, plusBtn, removeBtn);
    info.append(h4, meta, controls);
    row.append(img, info);
    listEl.appendChild(row);
  });
}

// Wishlist Logic
function toggleWishlist(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  const idx = state.wishlist.indexOf(productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    notify(`Removed "${p.name}" from wishlist`);
  } else {
    state.wishlist.push(productId);
    notify(`Saved "${p.name}" to wishlist`);
  }
  saveStorage();
  renderWishlist();
  renderCatalog();
  if (state.qvProduct && state.qvProduct.id === productId) {
    $("#qvWishBtn").textContent = state.wishlist.includes(productId) ? "Saved ♥" : "Save";
  }
}

function renderWishlist() {
  const count = state.wishlist.length;
  $("#wishlistCount").textContent = count;
  $("#wishlistDrawerCount").textContent = count;

  const listEl = $("#wishlistItems");
  listEl.replaceChildren();
  if (!count) {
    listEl.innerHTML = `<p class="drawer-empty">Your wishlist is empty. Tap the heart icon on any item to save it here.</p>`;
    return;
  }

  state.wishlist.forEach((id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;

    const row = document.createElement("div");
    row.className = "cart-item";

    const img = document.createElement("img");
    img.src = p.img;
    img.alt = p.name;

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const h4 = document.createElement("h4");
    h4.textContent = p.name;

    const meta = document.createElement("div");
    meta.className = "cart-item-meta";
    meta.textContent = `£${p.price.toFixed(2)}`;

    const controls = document.createElement("div");
    controls.className = "cart-item-controls";

    const moveBtn = document.createElement("button");
    moveBtn.type = "button";
    moveBtn.className = "add-btn";
    moveBtn.textContent = "Move to Bag";
    moveBtn.addEventListener("click", () => {
      addToCart(p.id, VARIANT_PRESETS[p.variantType].options[0], 1);
    });

    const remBtn = document.createElement("button");
    remBtn.type = "button";
    remBtn.className = "remove-item";
    remBtn.textContent = "Remove";
    remBtn.addEventListener("click", () => toggleWishlist(p.id));

    controls.append(moveBtn, remBtn);
    info.append(h4, meta, controls);
    row.append(img, info);
    listEl.appendChild(row);
  });
}

// Drawers & Modals
function toggleDrawer(drawerId, backdropId, open) {
  const drawer = $(drawerId);
  const backdrop = $(backdropId);
  drawer.classList.toggle("open", open);
  backdrop.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", String(!open));
}

function openQuickView(idOrName) {
  const product = PRODUCTS.find((p) => p.id === idOrName || p.name === idOrName);
  if (!product) return;

  state.qvProduct = product;
  state.qvQty = 1;
  const preset = VARIANT_PRESETS[product.variantType];
  state.qvVariant = preset.options[0];

  $("#qvImg").src = product.img;
  $("#qvImg").alt = product.name;
  $("#qvCategory").textContent = CATEGORY_LABELS[product.category];
  $("#qvTitle").textContent = product.name;
  $("#qvPrice").textContent = `£${product.price.toFixed(2)}`;
  $("#qvDesc").textContent = product.desc;
  $("#qvReviews").textContent = `${product.rating.toFixed(1)} (${product.reviews} reviews)`;
  $("#qvQtyVal").textContent = "1";
  $("#qvVariantLabel").textContent = `${preset.label}:`;
  $("#qvWishBtn").textContent = state.wishlist.includes(product.id) ? "Saved ♥" : "Save";

  const badgeEl = $("#qvBadge");
  if (product.badge) {
    badgeEl.textContent = product.badge;
    badgeEl.hidden = false;
  } else {
    badgeEl.hidden = true;
  }

  const oldEl = $("#qvOldPrice");
  if (product.oldPrice) {
    oldEl.textContent = `£${product.oldPrice.toFixed(2)}`;
    oldEl.hidden = false;
  } else {
    oldEl.hidden = true;
  }

  const starsEl = $("#qvStars");
  starsEl.replaceChildren(buildStarsFragment(product.rating));

  const chipsEl = $("#qvVariantChips");
  chipsEl.replaceChildren();
  preset.options.forEach((opt, i) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `variant-chip${i === 0 ? " active" : ""}`;
    chip.textContent = opt;
    chip.addEventListener("click", () => {
      state.qvVariant = opt;
      $$(".variant-chip", chipsEl).forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
    });
    chipsEl.appendChild(chip);
  });

  $("#quickViewBackdrop").hidden = false;
}

function closeQuickView() {
  $("#quickViewBackdrop").hidden = true;
  state.qvProduct = null;
}

function setFilter(category) {
  state.filter = category;
  $$(".filter-btn").forEach((btn) => {
    const active = btn.dataset.filter === category;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  renderCatalog();
}

function syncSearchInputs(value) {
  state.search = value;
  $("#searchInput").value = value;
  $("#catalogSearchInput").value = value;
  $("#searchClear").hidden = !value.length;
  renderCatalog();
}

function resetAllFilters() {
  state.filter = "all";
  state.sort = "featured";
  $("#sortSelect").value = "featured";
  syncSearchInputs("");
  setFilter("all");
}

function openCheckoutModal() {
  if (!state.cart.length) {
    notify("Your shopping bag is empty. Add an item first to order.");
    return;
  }

  const previewEl = $("#checkoutItemsPreview");
  previewEl.replaceChildren();
  state.cart.forEach((item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.id);
    if (!p) return;
    const row = document.createElement("div");
    row.className = "checkout-preview-row";
    const left = document.createElement("span");
    left.textContent = `${item.qty} × ${p.name} (${item.variant})`;
    const right = document.createElement("strong");
    right.textContent = `£${(p.price * item.qty).toFixed(2)}`;
    row.append(left, right);
    previewEl.appendChild(row);
  });

  toggleDrawer("#cartDrawer", "#cartBackdrop", false);
  $("#checkoutFormView").hidden = false;
  $("#checkoutSuccessView").hidden = true;
  $("#checkoutBackdrop").hidden = false;
}

// Event Bindings
$("#menuToggle").addEventListener("click", () => {
  const open = $("#mainNav").classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(open));
});

$$(".nav-link").forEach((link) =>
  link.addEventListener("click", () => {
    $("#mainNav").classList.remove("open");
    $("#menuToggle").setAttribute("aria-expanded", "false");
  })
);

$$(".filter-btn").forEach((btn) => btn.addEventListener("click", () => setFilter(btn.dataset.filter)));

$$("[data-jump-filter]").forEach((el) =>
  el.addEventListener("click", () => setFilter(el.dataset.jumpFilter))
);

$$("[data-quick-name]").forEach((el) => {
  el.addEventListener("click", () => openQuickView(el.dataset.quickName));
  if (el.getAttribute("role") === "button") {
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openQuickView(el.dataset.quickName);
      }
    });
  }
});

$("#sortSelect").addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderCatalog();
});

$("#searchInput").addEventListener("input", (e) => {
  syncSearchInputs(e.target.value);
});

$("#catalogSearchInput").addEventListener("input", (e) => {
  syncSearchInputs(e.target.value);
});

function handleSearchSubmit(e, inputEl) {
  e.preventDefault();
  const term = inputEl.value.trim();
  syncSearchInputs(inputEl.value);
  $("#shop").scrollIntoView({ behavior: "smooth" });
  if (!term) {
    inputEl.focus();
    notify("Showing all 67 curated products");
    return;
  }
  const matches = getFilteredProducts().length;
  notify(matches ? `Found ${matches} result${matches === 1 ? "" : "s"} for "${term}"` : `No items matched "${term}"`);
}

$("#headerSearchForm").addEventListener("submit", (e) => handleSearchSubmit(e, $("#searchInput")));
$("#catalogSearchForm").addEventListener("submit", (e) => handleSearchSubmit(e, $("#catalogSearchInput")));

$("#searchClear").addEventListener("click", () => {
  syncSearchInputs("");
  $("#searchInput").focus();
});

$("#resetFiltersBtn").addEventListener("click", resetAllFilters);
$("#emptyResetBtn").addEventListener("click", resetAllFilters);

// Quick View Modal Listeners
$("#qvCloseBtn").addEventListener("click", closeQuickView);
$("#quickViewBackdrop").addEventListener("click", (e) => {
  if (e.target === $("#quickViewBackdrop")) closeQuickView();
});

$("#qvQtyMinus").addEventListener("click", () => {
  if (state.qvQty > 1) {
    state.qvQty--;
    $("#qvQtyVal").textContent = state.qvQty;
  }
});

$("#qvQtyPlus").addEventListener("click", () => {
  state.qvQty++;
  $("#qvQtyVal").textContent = state.qvQty;
});

$("#qvAddBtn").addEventListener("click", () => {
  if (!state.qvProduct) return;
  addToCart(state.qvProduct.id, state.qvVariant, state.qvQty);
  closeQuickView();
});

$("#qvOrderBtn").addEventListener("click", () => {
  if (!state.qvProduct) return;
  addToCart(state.qvProduct.id, state.qvVariant, state.qvQty);
  closeQuickView();
  openCheckoutModal();
});

$("#qvWishBtn").addEventListener("click", () => {
  if (state.qvProduct) toggleWishlist(state.qvProduct.id);
});

// Cart & Wishlist Drawer Listeners
$("#openCartBtn").addEventListener("click", () => toggleDrawer("#cartDrawer", "#cartBackdrop", true));
$("#closeCartBtn").addEventListener("click", () => toggleDrawer("#cartDrawer", "#cartBackdrop", false));
$("#cartBackdrop").addEventListener("click", () => toggleDrawer("#cartDrawer", "#cartBackdrop", false));

$("#openWishlistBtn").addEventListener("click", () => toggleDrawer("#wishlistDrawer", "#wishlistBackdrop", true));
$("#closeWishlistBtn").addEventListener("click", () => toggleDrawer("#wishlistDrawer", "#wishlistBackdrop", false));
$("#wishlistBackdrop").addEventListener("click", () => toggleDrawer("#wishlistDrawer", "#wishlistBackdrop", false));

// Deal Angle Switcher & CTA
$$(".deal-thumb").forEach((thumb) => {
  thumb.addEventListener("click", () => {
    $("#dealMainImg").src = thumb.dataset.dealImg;
    $$(".deal-thumb").forEach((t) => t.classList.remove("active"));
    thumb.classList.add("active");
  });
});

$("#claimDealBtn").addEventListener("click", () => {
  addToCart("g-01", "Standard Pack", 1);
  toggleDrawer("#cartDrawer", "#cartBackdrop", true);
});

// Promo Code Form
$("#promoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const code = $("#promoInput").value.trim().toUpperCase();
  const feedback = $("#promoFeedback");
  if (PROMO_CODES[code]) {
    state.promo = PROMO_CODES[code];
    feedback.className = "promo-feedback";
    feedback.textContent = `Applied ${state.promo.label}!`;
    renderCart();
    notify(`Promo code ${code} applied`);
  } else {
    state.promo = null;
    feedback.className = "promo-feedback error";
    feedback.textContent = "Invalid code. Try NICKY10 or VIP20.";
    renderCart();
  }
});

// Checkout Modal Flow
$("#checkoutBtn").addEventListener("click", openCheckoutModal);

$("#checkoutCloseBtn").addEventListener("click", () => ($("#checkoutBackdrop").hidden = true));
$("#checkoutBackdrop").addEventListener("click", (e) => {
  if (e.target === $("#checkoutBackdrop")) $("#checkoutBackdrop").hidden = true;
});

$("#checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const refNum = Math.floor(1000 + Math.random() * 9000);
  const customerName = $("#chkName").value.trim();
  const customerEmail = $("#chkEmail").value.trim();
  const customerAddress = $("#chkAddress").value.trim();
  const customerCity = $("#chkCity").value.trim();
  const paymentMethod = $("#chkMethod").value;
  const paidTotal = $("#cartTotal").textContent;

  $("#orderRefCode").textContent = `#NSL-2026-${refNum}`;

  const receiptEl = $("#orderReceiptDetails");
  receiptEl.replaceChildren();
  [
    ["Customer", customerName],
    ["Email", customerEmail],
    ["Deliver To", `${customerAddress}, ${customerCity}`],
    ["Payment", paymentMethod],
    ["Total Paid", paidTotal]
  ].forEach(([label, val]) => {
    const line = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = `${label}: `;
    const span = document.createElement("span");
    span.textContent = val;
    line.append(strong, span);
    receiptEl.appendChild(line);
  });

  state.cart = [];
  state.promo = null;
  $("#promoInput").value = "";
  $("#promoFeedback").textContent = "";
  saveStorage();
  renderCart();
  $("#checkoutFormView").hidden = true;
  $("#checkoutSuccessView").hidden = false;
  e.target.reset();
  notify(`Order #NSL-2026-${refNum} confirmed!`);
});

$("#doneCheckoutBtn").addEventListener("click", () => {
  $("#checkoutBackdrop").hidden = true;
  notify("Thank you for shopping with Nicky Store LTD!");
});

// VIP & Contact Forms
$("#vipForm").addEventListener("submit", (e) => {
  e.preventDefault();
  $("#vipStatus").innerHTML = "Welcome to Nicky VIP! Use code <strong>NICKY10</strong> (10% off) or <strong>VIP20</strong> (20% off) in your bag.";
  e.target.reset();
  notify("VIP discount code unlocked!");
});

$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  $("#formStatus").textContent = "Thank you! Your message has been received by Nicky Store LTD support.";
  e.target.reset();
  notify("Message sent successfully");
});

// Keyboard Shortcuts & Scroll UX
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeQuickView();
    $("#checkoutBackdrop").hidden = true;
    toggleDrawer("#cartDrawer", "#cartBackdrop", false);
    toggleDrawer("#wishlistDrawer", "#wishlistBackdrop", false);
  }
  if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
    e.preventDefault();
    $("#searchInput").focus();
  }
});

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  $("#siteHeader").classList.toggle("scrolled", y > 20);
  $("#backToTop").classList.toggle("show", y > 500);
});

$("#backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Rotating Announcement Bar & Countdown Timer
let annIdx = 0;
setInterval(() => {
  annIdx = (annIdx + 1) % ANNOUNCEMENTS.length;
  $("#announcementText").innerHTML = ANNOUNCEMENTS[annIdx];
}, 5500);

let remainingSeconds = 11 * 3600 + 48 * 60 + 30;
setInterval(() => {
  remainingSeconds = remainingSeconds > 0 ? remainingSeconds - 1 : 12 * 3600;
  const h = Math.floor(remainingSeconds / 3600);
  const m = Math.floor((remainingSeconds % 3600) / 60);
  const s = remainingSeconds % 60;
  $("#cdHours").textContent = String(h).padStart(2, "0");
  $("#cdMins").textContent = String(m).padStart(2, "0");
  $("#cdSecs").textContent = String(s).padStart(2, "0");
}, 1000);

// Scroll Reveal Observer
const revealEls = $$(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in-view"));
}

// Initial Render
renderCatalog();
renderWishlist();
renderCart();
