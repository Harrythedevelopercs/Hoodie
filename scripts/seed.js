const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbDir = path.join(__dirname, '../data');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const dbPath = path.join(dbDir, 'products.db');
const db = new Database(dbPath);

// Enable WAL mode for high performance
db.pragma('journal_mode = WAL');

// Drop and create tables
db.exec(`
  DROP TABLE IF EXISTS reviews;
  DROP TABLE IF EXISTS categories;
  DROP TABLE IF EXISTS products;

  CREATE TABLE categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    tagline TEXT,
    hero_image TEXT,
    display_order INTEGER DEFAULT 0
  );

  CREATE TABLE products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    subtitle TEXT,
    category TEXT NOT NULL,
    category_name TEXT NOT NULL,
    description TEXT NOT NULL,
    long_description TEXT,
    starting_price REAL NOT NULL,
    unit_label TEXT DEFAULT '/unit',
    min_quantity INTEGER DEFAULT 10,
    image_url TEXT NOT NULL,
    hover_image_url TEXT,
    gallery_images_json TEXT,
    rating REAL DEFAULT 4.9,
    reviews_count INTEGER DEFAULT 100,
    badge TEXT,
    lead_time TEXT DEFAULT '10 business days',
    material TEXT,
    material_options_json TEXT,
    print_options_json TEXT,
    sizes_json TEXT,
    size_category TEXT DEFAULT 'medium',
    volume_pricing_json TEXT,
    specs_json TEXT,
    features_json TEXT,
    faqs_json TEXT,
    dieline_filename TEXT,
    is_best_seller INTEGER DEFAULT 0,
    is_unbranded INTEGER DEFAULT 0,
    is_featured INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_slug TEXT,
    author TEXT NOT NULL,
    rating INTEGER DEFAULT 5,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    company_name TEXT,
    date TEXT,
    is_verified INTEGER DEFAULT 1
  );
`);

console.log('Database schema created.');

const insertCategory = db.prepare(`
  INSERT INTO categories (id, name, description, tagline, hero_image, display_order)
  VALUES (@id, @name, @description, @tagline, @hero_image, @display_order)
`);

const categories = [
  {
    id: 'custom-boxes',
    name: 'Custom Boxes',
    description: 'Fully branded custom mailer and shipping boxes engineered for e-commerce, D2C, and retail.',
    tagline: 'Premium unboxing experiences with low 10-unit MOQs and vibrant full-color printing.',
    hero_image: '/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png',
    display_order: 1
  },
  {
    id: 'mailer-boxes',
    name: 'Mailer Boxes',
    description: 'Corrugated tab-lock mailers designed to withstand transit while elevating your unboxing moment.',
    tagline: 'The #1 packaging choice for subscription brands, cosmetics, apparel, and direct delivery.',
    hero_image: '/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png',
    display_order: 2
  },
  {
    id: 'shipping-boxes',
    name: 'Shipping Boxes',
    description: 'Heavy-duty corrugated shipping cartons built for bulk distribution, freight, and safe transport.',
    tagline: 'Engineered with 32 ECT to 44 ECT burst-resistant corrugated fluting for complete cargo protection.',
    hero_image: '/images/arka/custom-boxes-shipper.png',
    display_order: 3
  },
  {
    id: 'poly-mailers',
    name: 'Poly & Bubble Mailers',
    description: 'Flexible, lightweight, waterproof mailers crafted from recycled plastics and compostable resins.',
    tagline: 'Puncture-proof postal shipping bags with dual-seal adhesive strips for hassle-free returns.',
    hero_image: '/images/arka/custom-poly-mailers_1.webp',
    display_order: 4
  },
  {
    id: 'product-boxes',
    name: 'Product Boxes',
    description: 'Custom printed folding cartons and retail paperboard boxes that captivate customers on store shelves.',
    tagline: 'Crisp folding carton paperboard with soft-touch matte lamination, spot UV, and hot foil stamping.',
    hero_image: '/images/arka/custom-carton-boxes_1.webp',
    display_order: 5
  },
  {
    id: 'eco-friendly',
    name: '100% Eco-Friendly',
    description: 'FSC® certified, plant-based, and commercially compostable packaging made with zero toxic inks.',
    tagline: 'Protect your products and the planet with circular materials that decompose naturally.',
    hero_image: '/images/arka/arka_asset_62.webp',
    display_order: 6
  },
  {
    id: 'unbranded',
    name: 'Non-Branded Packaging',
    description: 'Cost-effective plain stock kraft and white cartons ready for instant next-day fulfillment.',
    tagline: 'Wholesale pricing, standard commercial dimensions, and no design setup fees.',
    hero_image: '/images/arka/4ea0ec8f26a8c9c1d0017027fed0cbc6b9a7583b.png',
    display_order: 7
  },
  {
    id: 'custom-packing',
    name: 'Specialty & Retail Boxes',
    description: 'Engineered rigid luxury boxes, display containers, shoe cartons, and gift packaging.',
    tagline: 'Sophisticated magnetic-closure rigid boxes and custom foam inserts tailored to luxury merchandise.',
    hero_image: '/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png',
    display_order: 8
  },
  {
    id: 'accessories',
    name: 'Tape, Tissue & Stickers',
    description: 'Custom gummed paper tape, acid-free branded wrapping tissue, and roll stickers.',
    tagline: 'Complete your branded presentation down to the finest tactile details.',
    hero_image: '/images/arka/brand-tissue-paper.png',
    display_order: 9
  }
];

for (const cat of categories) {
  insertCategory.run(cat);
}

const insertProduct = db.prepare(`
  INSERT INTO products (
    slug, title, subtitle, category, category_name, description, long_description,
    starting_price, unit_label, min_quantity, image_url, hover_image_url, gallery_images_json,
    rating, reviews_count, badge, lead_time, material, material_options_json, print_options_json,
    sizes_json, size_category, volume_pricing_json, specs_json, features_json, faqs_json,
    dieline_filename, is_best_seller, is_unbranded, is_featured
  ) VALUES (
    @slug, @title, @subtitle, @category, @category_name, @description, @long_description,
    @starting_price, @unit_label, @min_quantity, @image_url, @hover_image_url, @gallery_images_json,
    @rating, @reviews_count, @badge, @lead_time, @material, @material_options_json, @print_options_json,
    @sizes_json, @size_category, @volume_pricing_json, @specs_json, @features_json, @faqs_json,
    @dieline_filename, @is_best_seller, @is_unbranded, @is_featured
  )
`);

const products = [
  {
    slug: 'custom-mailer-boxes',
    title: 'Custom Mailer Boxes',
    subtitle: 'Roll-End Tab-Lock Corrugated Mailers',
    category: 'custom-boxes',
    category_name: 'Custom Boxes',
    description: 'Eco-friendly and sustainable, the preferred packaging choice for Direct-to-Consumer brands. Manufactured with heavy-duty corrugated board with high-definition interior and exterior printing.',
    long_description: 'Our Custom Mailer Boxes deliver an unforgettable unboxing experience while safeguarding your products during transit. Engineered with interlocking side flaps and front dust wings, these boxes lock shut securely without requiring tape. Printed using high-resolution digital CMYK technology on FSC-certified corrugated flute, each box showcases your brand colors with photographic vibrancy.',
    starting_price: 1.14,
    unit_label: '/unit',
    min_quantity: 10,
    image_url: '/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png',
    hover_image_url: '/images/arka/arka_asset_65.png',
    gallery_images_json: JSON.stringify([
      '/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png',
      '/images/arka/arka_asset_65.png',
      '/images/arka/arka_asset_67.png',
      '/images/arka/arka_asset_72.png'
    ]),
    rating: 4.9,
    reviews_count: 1420,
    badge: 'BEST SELLER',
    lead_time: '10 business days',
    material: 'E-flute / B-flute Corrugated Cardboard (FSC® Certified)',
    material_options_json: JSON.stringify([
      'Standard White Corrugated',
      'Natural Brown Kraft',
      'Bleached Super-White Gloss',
      'Premium Soft-Touch Matte'
    ]),
    print_options_json: JSON.stringify([
      { id: 'outside', name: 'Outside Only', multiplier: 1.0 },
      { id: 'inside', name: 'Inside Only', multiplier: 1.05 },
      { id: 'both', name: 'Inside & Outside', multiplier: 1.25 }
    ]),
    sizes_json: JSON.stringify([
      '6" x 4" x 3"',
      '8" x 6" x 4"',
      '9" x 6" x 4"',
      '10" x 8" x 4"',
      '12" x 9" x 4"',
      'Custom Size'
    ]),
    size_category: 'medium',
    volume_pricing_json: JSON.stringify([
      { qty: 10, price: 3.20 },
      { qty: 50, price: 2.45 },
      { qty: 100, price: 1.85 },
      { qty: 250, price: 1.45 },
      { qty: 500, price: 1.25 },
      { qty: 1000, price: 1.14 }
    ]),
    specs_json: JSON.stringify({
      'Flute Profile': 'E-Flute (1/16") or B-Flute (1/8")',
      'Board Strength': '32 ECT (Edge Crush Test - holds up to 30 lbs)',
      'Printing Method': 'High-Definition Digital CMYK + Flexo Spot',
      'Sustainability': '100% Recyclable, FSC-C123456 Mix Certified',
      'Inks': 'Water-based, non-toxic, food-contact safe soy inks',
      'Assembly': 'Tool-free self-locking folding tabs (no tape needed)'
    }),
    features_json: JSON.stringify([
      'Low minimum order: start with just 10 custom boxes',
      'Full interior and exterior edge-to-edge printing available',
      'Snap-shut roll end tuck front keeps items securely enclosed',
      '100% curbside recyclable and made with recycled content'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Do I need tape to seal custom mailer boxes?',
        answer: 'No. The roll-end tuck-front (RETF) design features self-locking side flaps and front wings that lock into place snugly without adhesive tape.'
      },
      {
        question: 'Can I print on both the inside and outside of the box?',
        answer: 'Yes! You can choose Outside Only, Inside Only, or Full Dual-Sided (Inside & Outside) printing in full photographic CMYK color.'
      },
      {
        question: 'What is the standard production turnaround time?',
        answer: 'Standard manufacturing takes approximately 10 business days. Expedited rush production is available for time-sensitive launches.'
      }
    ]),
    dieline_filename: 'SGC-Custom-Mailer-Box-Dieline.pdf',
    is_best_seller: 1,
    is_unbranded: 0,
    is_featured: 1
  },
  {
    slug: 'custom-shipping-boxes',
    title: 'Custom Shipping Boxes',
    subtitle: 'Heavy-Duty Corrugated Shippers (RSC)',
    category: 'shipping-boxes',
    category_name: 'Shipping Boxes',
    description: 'Sturdy, protective corrugated boxes designed to withstand shipping transit while showcasing your custom brand artwork boldly. Perfect for heavier items, subscription boxes, and wholesale shipments.',
    long_description: 'Built for maximum durability and transit security, SGC Custom Shipping Boxes are regular slotted containers (RSC) engineered from rigid C-flute or double-wall corrugated fiberboard. Whether shipping heavy bottles, electronics, hardware, or multi-item e-commerce parcels, your goods remain intact from warehouse to door.',
    starting_price: 0.85,
    unit_label: '/unit',
    min_quantity: 10,
    image_url: '/images/arka/custom-boxes-shipper.png',
    hover_image_url: '/images/arka/arka_asset_78.png',
    gallery_images_json: JSON.stringify([
      '/images/arka/custom-boxes-shipper.png',
      '/images/arka/arka_asset_78.png',
      '/images/arka/arka_asset_80.png',
      '/images/arka/arka_asset_84.png'
    ]),
    rating: 4.8,
    reviews_count: 980,
    badge: 'HEAVY DUTY',
    lead_time: '10-12 business days',
    material: 'C-flute / B-flute Kraft Corrugated (100% Recyclable)',
    material_options_json: JSON.stringify([
      'Standard Kraft (Brown)',
      'Oyster White Corrugated',
      'Heavy Double-Wall 44 ECT'
    ]),
    print_options_json: JSON.stringify([
      { id: 'outside', name: 'Exterior Print (1-2 Colors)', multiplier: 1.0 },
      { id: 'full', name: 'Full-Coverage Exterior CMYK', multiplier: 1.15 }
    ]),
    sizes_json: JSON.stringify([
      '8" x 8" x 8"',
      '10" x 10" x 10"',
      '12" x 12" x 6"',
      '14" x 14" x 14"',
      '16" x 12" x 8"',
      'Custom Size'
    ]),
    size_category: 'large',
    volume_pricing_json: JSON.stringify([
      { qty: 10, price: 2.80 },
      { qty: 50, price: 1.95 },
      { qty: 100, price: 1.40 },
      { qty: 250, price: 1.15 },
      { qty: 500, price: 0.95 },
      { qty: 1000, price: 0.85 }
    ]),
    specs_json: JSON.stringify({
      'Flute Profile': 'C-Flute (3/16") or Double Wall (5/16")',
      'Board Strength': '32 ECT to 44 ECT Bursting Strength (tested up to 65 lbs)',
      'Box Style': 'Regular Slotted Carton (RSC) standard shipping box',
      'Sustainability': '100% Curbside Recyclable, 75%+ Post-Consumer Content',
      'Pallet Optimization': 'Standard sizes optimized for standard 48x40 pallets'
    }),
    features_json: JSON.stringify([
      'Heavy-duty puncture-resistant corrugated walls',
      'Edge crush certified for courier transit (FedEx, UPS, USPS)',
      'Crisp high-contrast flexographic printing',
      'Flat-packed for space-saving compact storage'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'What is the weight capacity of these shipping boxes?',
        answer: 'Our standard 32 ECT shipping boxes support up to 35 lbs. Our heavy-duty 44 ECT double-wall options hold up to 65+ lbs safely.'
      },
      {
        question: 'Do these boxes require tape?',
        answer: 'Yes, standard RSC shipping cartons fold along flaps and require packaging tape (such as our reinforced gummed paper tape) to seal.'
      }
    ]),
    dieline_filename: 'SGC-Shipping-Box-RSC-Dieline.pdf',
    is_best_seller: 1,
    is_unbranded: 0,
    is_featured: 1
  },
  {
    slug: 'custom-carton-boxes',
    title: 'Custom Folding Cartons',
    subtitle: 'Premium Retail Product Cartons',
    category: 'product-boxes',
    category_name: 'Product Boxes',
    description: 'Sleek, lightweight paperboard boxes tailor-made for cosmetics, skincare, vitamins, and premium retail displays. Features rich vibrant color printing, embossing, and foil options.',
    long_description: 'Give your retail products instant shelf presence. Crafted from premium solid bleached sulfate (SBS) paperboard, our Custom Folding Cartons feature razor-sharp crease lines, auto-lock or tuck bottoms, and high-impact decorative finishes including velvety soft-touch lamination, raised spot UV, and hot metallic foil stamping.',
    starting_price: 0.42,
    unit_label: '/unit',
    min_quantity: 10,
    image_url: '/images/arka/custom-carton-boxes_1.webp',
    hover_image_url: '/images/arka/arka_asset_58.webp',
    gallery_images_json: JSON.stringify([
      '/images/arka/custom-carton-boxes_1.webp',
      '/images/arka/arka_asset_58.webp',
      '/images/arka/CustomLotionBoxes-2_2.png',
      '/images/arka/CustomPhoneCaseBoxes-3.png'
    ]),
    rating: 4.9,
    reviews_count: 730,
    badge: 'POPULAR',
    lead_time: '8-10 business days',
    material: '18pt - 24pt SBS Paperboard (FSC® Certified)',
    material_options_json: JSON.stringify([
      '18pt SBS Bright White',
      '24pt Heavyweight SBS',
      '18pt Kraft Paperboard',
      'Metallic Foil-Laminated Board'
    ]),
    print_options_json: JSON.stringify([
      { id: 'cmyk', name: 'Full-Color CMYK Print', multiplier: 1.0 },
      { id: 'spot_uv', name: 'CMYK + Spot Gloss UV', multiplier: 1.15 },
      { id: 'foil', name: 'CMYK + Metallic Foil Stamping', multiplier: 1.30 }
    ]),
    sizes_json: JSON.stringify([
      '3" x 3" x 5"',
      '4" x 2" x 6"',
      '5" x 5" x 2"',
      '2.5" x 2.5" x 4"',
      'Custom Size'
    ]),
    size_category: 'small',
    volume_pricing_json: JSON.stringify([
      { qty: 10, price: 1.80 },
      { qty: 50, price: 1.10 },
      { qty: 100, price: 0.75 },
      { qty: 250, price: 0.58 },
      { qty: 500, price: 0.48 },
      { qty: 1000, price: 0.42 }
    ]),
    specs_json: JSON.stringify({
      'Paper Stock': '18pt (350 GSM) or 24pt (450 GSM) SBS Cardstock',
      'Finishing Options': 'Matte, High-Gloss, Soft-Touch Velvet, Spot UV',
      'Closure Mechanism': 'Straight Tuck End (STE) or Auto-Lock Bottom',
      'Print Resolution': 'Offset Litho & Digital 1200+ DPI',
      'Certifications': 'FSC® Mix, FDA Compliant for Indirect Food Packaging'
    }),
    features_json: JSON.stringify([
      'Ultra-crisp folding lines and structural precision',
      'Stunning matte, velvet soft-touch, or high-gloss coatings',
      'Ideal for cosmetics, bottles, pharmaceuticals, and electronics',
      'Ships flat for easy high-speed assembly'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Are folding cartons thick enough to ship on their own?',
        answer: 'Folding cartons are primary retail product packaging designed for shelf display and customer presentation. For postal delivery, they should be placed inside a corrugated mailer or shipping box.'
      },
      {
        question: 'Can I add a clear plastic window or cutout?',
        answer: 'Yes! We provide custom die-cut windows with biodegradable cellulose or PET film to display your product inside.'
      }
    ]),
    dieline_filename: 'SGC-Folding-Carton-STE-Dieline.pdf',
    is_best_seller: 1,
    is_unbranded: 0,
    is_featured: 1
  },
  {
    slug: 'custom-poly-mailer',
    title: 'Custom Poly Mailers',
    subtitle: 'Waterproof Flexible Brand Mailers',
    category: 'poly-mailers',
    category_name: 'Poly & Bubble Mailers',
    description: 'Durable, waterproof, and tear-resistant poly mailers engineered for soft goods, apparel, and merchandise. Available in recycled and compostable resin blends with dual adhesive peel strips.',
    long_description: 'Engineered for modern e-commerce apparel and soft goods brands, our Custom Poly Mailers combine featherweight shipping economics with robust waterproof protection. Made from multi-layer recycled polyethylene, each mailer includes a tamper-evident adhesive seal and an optional second return strip.',
    starting_price: 0.68,
    unit_label: '/unit',
    min_quantity: 10,
    image_url: '/images/arka/custom-poly-mailers_1.webp',
    hover_image_url: '/images/arka/arka_asset_62.webp',
    gallery_images_json: JSON.stringify([
      '/images/arka/custom-poly-mailers_1.webp',
      '/images/arka/arka_asset_62.webp',
      '/images/arka/7aef359f2076fea5466b6a864c694964bde89c7f.png'
    ]),
    rating: 4.8,
    reviews_count: 640,
    badge: 'WEATHERPROOF',
    lead_time: '10 business days',
    material: '100% Recycled Low-Density Polyethylene (LDPE)',
    material_options_json: JSON.stringify([
      '100% Post-Consumer Recycled LDPE',
      'Plant-Based Compostable Resin',
      'Opaque Heavy-Duty 3.15 Mil'
    ]),
    print_options_json: JSON.stringify([
      { id: 'one_side', name: '1-Side Brand Logo Print', multiplier: 1.0 },
      { id: 'both_sides', name: '2-Sided Full Pattern Print', multiplier: 1.20 }
    ]),
    sizes_json: JSON.stringify([
      '6" x 9"',
      '9" x 12"',
      '12" x 15.5"',
      '14" x 19"',
      'Custom Size'
    ]),
    size_category: 'medium',
    volume_pricing_json: JSON.stringify([
      { qty: 10, price: 1.95 },
      { qty: 50, price: 1.35 },
      { qty: 100, price: 0.98 },
      { qty: 250, price: 0.82 },
      { qty: 500, price: 0.74 },
      { qty: 1000, price: 0.68 }
    ]),
    specs_json: JSON.stringify({
      'Film Thickness': '2.5 Mil to 3.15 Mil Heavy Gauge Puncture Resistant',
      'Closure System': 'Dual adhesive strip (1 for outbound, 1 for easy customer returns)',
      'Opacity': '100% Grey opaque interior lining for privacy',
      'Weather Resistance': 'Impermeable to rain, snow, moisture, and dirt'
    }),
    features_json: JSON.stringify([
      'Ultra-lightweight to minimize postage and courier expenses',
      'Dual adhesive peel-and-seal strips simplify customer returns',
      'Tear-resistant side seams prevent punctures and bursts',
      'Printed with zero toxic solvents'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Are these mailers completely waterproof?',
        answer: 'Yes, our LDPE multi-layer mailers are 100% waterproof and moisture-resistant to safeguard clothing, textiles, and merchandise.'
      },
      {
        question: 'What is the benefit of the dual adhesive strip?',
        answer: 'The first adhesive strip seals the package for outbound delivery. The second strip allows the customer to reuse the same bag if they need to return an item.'
      }
    ]),
    dieline_filename: 'SGC-Poly-Mailer-Dieline.pdf',
    is_best_seller: 1,
    is_unbranded: 0,
    is_featured: 1
  },
  {
    slug: 'custom-tissue-paper',
    title: 'Custom Tissue Paper',
    subtitle: 'Acid-Free Printed Wrapping Tissue',
    category: 'accessories',
    category_name: 'Tape, Tissue & Stickers',
    description: 'Elevate your unboxing experience with custom patterned tissue paper. Made with 100% FSC-certified acid-free paper and eco-friendly soy-based inks that leave a lasting impression.',
    long_description: 'Wrap your items in pure elegance. SGC Custom Branded Tissue Paper adds luxury, tactile delight, and brand prestige to any box or package. Printed on premium 10lb or 17lb FSC-certified translucent paper stock with non-toxic, bleed-resistant inks.',
    starting_price: 2.83,
    unit_label: '/unit',
    min_quantity: 10,
    image_url: '/images/arka/custom-tissue-paper_1_42089469-617c-4aa1-af99-1df36f4c2531.webp',
    hover_image_url: '/images/arka/brand-tissue-paper.png',
    gallery_images_json: JSON.stringify([
      '/images/arka/custom-tissue-paper_1_42089469-617c-4aa1-af99-1df36f4c2531.webp',
      '/images/arka/brand-tissue-paper.png',
      '/images/arka/arka_asset_83.webp',
      '/images/arka/arka_asset_87.png'
    ]),
    rating: 4.9,
    reviews_count: 860,
    badge: 'LUXURY TOUCH',
    lead_time: '7-10 business days',
    material: '10lb - 17lb FSC® Certified Acid-Free Tissue Paper',
    material_options_json: JSON.stringify([
      '17lb Translucent White Tissue',
      '10lb Ultra-Lightweight Translucent',
      'Natural Brown Kraft Tissue'
    ]),
    print_options_json: JSON.stringify([
      { id: '1color', name: '1-Color Pattern Repeat', multiplier: 1.0 },
      { id: '2color', name: '2-Color Pattern Repeat', multiplier: 1.18 },
      { id: 'fullcmyk', name: 'Full-Color Photographic CMYK', multiplier: 1.35 }
    ]),
    sizes_json: JSON.stringify([
      '15" x 20"',
      '20" x 30"'
    ]),
    size_category: 'small',
    volume_pricing_json: JSON.stringify([
      { qty: 10, price: 4.50 },
      { qty: 50, price: 3.80 },
      { qty: 100, price: 3.20 },
      { qty: 250, price: 2.95 },
      { qty: 500, price: 2.83 }
    ]),
    specs_json: JSON.stringify({
      'Paper Weight': '17lb (28 GSM) premium crisp texture',
      'Acid-Free': '100% Acid-free, pH neutral (won’t tarnish jewelry or textiles)',
      'Ink Formulation': 'Soy and vegetable-based bleed-resistant inks',
      'Packaging': 'Delivered in flat poly-wrapped reams for easy dispensing'
    }),
    features_json: JSON.stringify([
      'Acid-free paper will not discolor or tarnish sensitive goods',
      'Crisp, luxury crinkle and unboxing sound',
      'Step-and-repeat logo or custom vector pattern printing',
      'Certified FSC mix wood pulp from responsibly managed forests'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Will the ink rub off onto clothing or jewelry?',
        answer: 'No. We use cured soy-based inks that are formulated specifically not to smudge, bleed, or transfer onto delicate fabrics or jewelry.'
      }
    ]),
    dieline_filename: 'SGC-Tissue-Paper-Dieline.pdf',
    is_best_seller: 1,
    is_unbranded: 0,
    is_featured: 1
  },
  {
    slug: 'custom-tape',
    title: 'Custom Packing Tape',
    subtitle: 'Reinforced Water-Activated Gummed Paper Tape',
    category: 'accessories',
    category_name: 'Tape, Tissue & Stickers',
    description: 'High-adhesion water-activated gummed paper tape embedded with fiberglass filaments. Tamper-evident, 100% recyclable, and printed with crisp waterproof inks.',
    long_description: 'Seal cartons with maximum security and clean branding. Unlike plastic tape that easily peels or tears, SGC Water-Activated Tape bonds directly to corrugated fibers creating a tamper-evident seal that cannot be opened without leaving visible evidence.',
    starting_price: 9.50,
    unit_label: '/roll',
    min_quantity: 6,
    image_url: '/images/arka/brand-tissue-paper.png',
    hover_image_url: '/images/arka/arka_asset_87.png',
    gallery_images_json: JSON.stringify([
      '/images/arka/brand-tissue-paper.png',
      '/images/arka/arka_asset_87.png'
    ]),
    rating: 4.8,
    reviews_count: 420,
    badge: 'TAMPER EVIDENT',
    lead_time: '7-10 business days',
    material: 'Reinforced Kraft Paper with Natural Starch Adhesive',
    material_options_json: JSON.stringify([
      'Natural Brown Reinforced Kraft',
      'Bright White Reinforced Paper'
    ]),
    print_options_json: JSON.stringify([
      { id: '1color', name: '1-Color Custom Print', multiplier: 1.0 },
      { id: '2color', name: '2-Color Custom Print', multiplier: 1.20 }
    ]),
    sizes_json: JSON.stringify([
      '2.8" x 375 ft roll',
      '2.8" x 450 ft roll'
    ]),
    size_category: 'small',
    volume_pricing_json: JSON.stringify([
      { qty: 6, price: 18.00 },
      { qty: 12, price: 14.50 },
      { qty: 24, price: 11.20 },
      { qty: 48, price: 9.50 }
    ]),
    specs_json: JSON.stringify({
      'Roll Width': '2.8 inches (72 mm)',
      'Adhesive': 'Cornstarch-based water-activated glue',
      'Reinforcement': 'Diamond-pattern fiberglass scrim reinforcement',
      'Recyclability': 'Can be recycled right along with the corrugated box'
    }),
    features_json: JSON.stringify([
      'Pilfer-proof seal bonds directly into the carton fiber',
      'One single strip seals top and bottom seams tightly',
      'Performs in extreme hot, cold, and humid shipping conditions',
      'Eco-friendly alternative to plastic packing tape'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Do I need a dispenser machine for water-activated tape?',
        answer: 'You can use an electric or manual water-activated tape dispenser, or simply use a damp sponge for smaller shipping volumes.'
      }
    ]),
    dieline_filename: 'SGC-Packing-Tape-Template.pdf',
    is_best_seller: 0,
    is_unbranded: 0,
    is_featured: 0
  },
  {
    slug: 'custom-stickers',
    title: 'Custom Roll Stickers & Labels',
    subtitle: 'Roll Labels & Die-Cut Vinyl Stickers',
    category: 'accessories',
    category_name: 'Tape, Tissue & Stickers',
    description: 'Durable weather-resistant vinyl stickers and roll labels. Perfect for sealing tissue wrap, branding standard shippers, or handing out as promotional swag.',
    long_description: 'Add an instant logo touchpoint to plain boxes, bags, tissue wrapping, and thank-you cards. SGC Custom Stickers are printed in rich CMYK with protective gloss or matte UV lamination to resist water, oils, and scratches.',
    starting_price: 0.15,
    unit_label: '/unit',
    min_quantity: 50,
    image_url: '/images/arka/brand-sticker.png',
    hover_image_url: '/images/arka/arka_asset_51.png',
    gallery_images_json: JSON.stringify([
      '/images/arka/brand-sticker.png',
      '/images/arka/arka_asset_51.png'
    ]),
    rating: 4.9,
    reviews_count: 890,
    badge: 'WEATHERPROOF',
    lead_time: '5-7 business days',
    material: 'White Vinyl / Clear / Kraft Paper with UV Lamination',
    material_options_json: JSON.stringify([
      'Matte White Vinyl',
      'High-Gloss White Vinyl',
      'Kraft Natural Paper',
      'Crystal Clear Film'
    ]),
    print_options_json: JSON.stringify([
      { id: 'cmyk', name: 'Full-Color Photographic CMYK', multiplier: 1.0 }
    ]),
    sizes_json: JSON.stringify([
      '2" x 2" Circle',
      '3" x 3" Square',
      '4" x 2" Rectangle',
      'Custom Die Cut'
    ]),
    size_category: 'small',
    volume_pricing_json: JSON.stringify([
      { qty: 50, price: 0.65 },
      { qty: 100, price: 0.42 },
      { qty: 250, price: 0.28 },
      { qty: 500, price: 0.20 },
      { qty: 1000, price: 0.15 }
    ]),
    specs_json: JSON.stringify({
      'Material': 'Durable polymeric vinyl or natural kraft paper',
      'Adhesive': 'Permanent pressure-sensitive acrylic adhesive',
      'Lamination': 'UV-protective matte or gloss barrier',
      'Format': 'Available as individual die-cut singles or continuous rolls'
    }),
    features_json: JSON.stringify([
      'Precision die-cut to any custom contour or shape',
      'Scratch, UV, and water-resistant protective layer',
      'Strong adhesive sticks securely to cardboard, plastic, and glass',
      'Rapid 5-day dispatch available'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Can stickers be ordered on rolls for automatic label applicators?',
        answer: 'Yes! We supply standard 3" core rolls compatible with both hand applicators and high-speed automatic bottling or boxing lines.'
      }
    ]),
    dieline_filename: 'SGC-Sticker-Label-Template.pdf',
    is_best_seller: 0,
    is_unbranded: 0,
    is_featured: 1
  },
  {
    slug: 'blank-mailer',
    title: 'Unbranded Mailer Boxes',
    subtitle: 'Plain Kraft & White Tab-Lock Mailers',
    category: 'unbranded',
    category_name: 'Non-Branded Packaging',
    description: 'High-quality plain kraft and white mailer boxes with no minimum branding. Ships flat and fast, offering clean minimalist presentation for brands that prefer simplicity or sticker branding.',
    long_description: 'Designed for brands that want clean, minimalist packaging ready to ship right away. Made with sturdy 32 ECT corrugated fluting in standard e-commerce dimensions, these boxes provide instant fulfillment versatility.',
    starting_price: 0.72,
    unit_label: '/unit',
    min_quantity: 25,
    image_url: '/images/arka/4ea0ec8f26a8c9c1d0017027fed0cbc6b9a7583b.png',
    hover_image_url: '/images/arka/arka_asset_49.png',
    gallery_images_json: JSON.stringify([
      '/images/arka/4ea0ec8f26a8c9c1d0017027fed0cbc6b9a7583b.png',
      '/images/arka/arka_asset_49.png'
    ]),
    rating: 4.8,
    reviews_count: 410,
    badge: 'READY TO SHIP',
    lead_time: '2-3 business days',
    material: 'Sturdy Corrugated Kraft / Bleached White',
    material_options_json: JSON.stringify([
      'Natural Brown Kraft',
      'Clean Bleached White'
    ]),
    print_options_json: JSON.stringify([
      { id: 'plain', name: 'Plain (Unprinted)', multiplier: 1.0 }
    ]),
    sizes_json: JSON.stringify([
      '7" x 5" x 2"',
      '8" x 6" x 4"',
      '9" x 6" x 4"',
      '10" x 7" x 3"',
      '12" x 9" x 4"'
    ]),
    size_category: 'medium',
    volume_pricing_json: JSON.stringify([
      { qty: 25, price: 1.45 },
      { qty: 100, price: 1.10 },
      { qty: 250, price: 0.90 },
      { qty: 500, price: 0.79 },
      { qty: 1000, price: 0.72 }
    ]),
    specs_json: JSON.stringify({
      'Flute Profile': 'E-Flute (1/16") rigid corrugated board',
      'Strength': '32 ECT rating',
      'Origin': 'Made in USA with 80% recycled content',
      'Recyclability': '100% curbside recyclable'
    }),
    features_json: JSON.stringify([
      'Ships within 24 to 48 hours from our central warehouse',
      'No design proofs or printing plates required',
      'Ideal for applying custom labels and branded tape',
      'Interlocking front tuck tabs for snug closure'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'How fast do unbranded mailers dispatch?',
        answer: 'Unbranded stock cartons are in stock and ship within 1-2 business days.'
      }
    ]),
    dieline_filename: 'SGC-Stock-Mailer-Specs.pdf',
    is_best_seller: 0,
    is_unbranded: 1,
    is_featured: 1
  },
  {
    slug: 'blank-shipper',
    title: 'Unbranded Shipping Boxes',
    subtitle: 'Standard Brown Corrugated Cartons (RSC)',
    category: 'unbranded',
    category_name: 'Non-Branded Packaging',
    description: 'Everyday standard kraft corrugated cartons manufactured to 32 ECT strength. Excellent for warehousing, fulfillment center bulk shipments, and e-commerce distribution.',
    long_description: 'Reliable workhorse corrugated cartons designed for shipping and fulfillment operations. Complies with all parcel carrier specifications and stacks evenly on standard pallets.',
    starting_price: 0.55,
    unit_label: '/unit',
    min_quantity: 25,
    image_url: '/images/arka/7e1f37f23249967a832c72ae4946b5c6226e86ca.png',
    hover_image_url: '/images/arka/arka_asset_79.png',
    gallery_images_json: JSON.stringify([
      '/images/arka/7e1f37f23249967a832c72ae4946b5c6226e86ca.png',
      '/images/arka/arka_asset_79.png'
    ]),
    rating: 4.7,
    reviews_count: 280,
    badge: 'BULK VALUE',
    lead_time: '2-3 business days',
    material: '32 ECT Kraft Corrugated Cardboard',
    material_options_json: JSON.stringify([
      'Standard Brown Kraft',
      'Heavy Double-Wall 44 ECT'
    ]),
    print_options_json: JSON.stringify([
      { id: 'plain', name: 'Plain (Unprinted)', multiplier: 1.0 }
    ]),
    sizes_json: JSON.stringify([
      '8" x 8" x 8"',
      '10" x 10" x 10"',
      '12" x 12" x 6"',
      '14" x 14" x 14"',
      '16" x 16" x 16"'
    ]),
    size_category: 'large',
    volume_pricing_json: JSON.stringify([
      { qty: 25, price: 1.25 },
      { qty: 100, price: 0.88 },
      { qty: 250, price: 0.72 },
      { qty: 500, price: 0.62 },
      { qty: 1000, price: 0.55 }
    ]),
    specs_json: JSON.stringify({
      'Construction': 'Regular Slotted Container (RSC)',
      'Board Grade': '32 ECT single wall corrugated',
      'Burst Test': '200 lb test certified',
      'Recyclability': '100% biodegradable & recyclable'
    }),
    features_json: JSON.stringify([
      'Low unit costs for high-volume fulfillment',
      'High stacking strength prevents carton collapse',
      'Bundle-strapped for compact delivery and handling'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Are volume discounts available for full truckload orders?',
        answer: 'Yes! Contact our sales team for custom freight and truckload pricing.'
      }
    ]),
    dieline_filename: 'SGC-Stock-Shipper-Specs.pdf',
    is_best_seller: 0,
    is_unbranded: 1,
    is_featured: 1
  },
  {
    slug: 'blank-poly-mailers',
    title: 'Unbranded Poly Mailers',
    subtitle: 'Bulk Pack of Self-Seal Shipping Bags',
    category: 'unbranded',
    category_name: 'Non-Branded Packaging',
    description: 'Bulk cartons of plain grey and white opaque poly mailers. 2.5 mil thickness provides puncture protection and complete privacy. Pressure-sensitive permanent self-seal closure.',
    long_description: 'Priced for high-velocity dispatch centers. Opaque interior prevents see-through inspection while the durable polymer skin resists tears and rough conveyor sorting.',
    starting_price: 77.57,
    unit_label: '/1,000 units',
    min_quantity: 1,
    image_url: '/images/arka/7aef359f2076fea5466b6a864c694964bde89c7f.png',
    hover_image_url: '/images/arka/custom-poly-mailers_1.webp',
    gallery_images_json: JSON.stringify([
      '/images/arka/7aef359f2076fea5466b6a864c694964bde89c7f.png',
      '/images/arka/custom-poly-mailers_1.webp'
    ]),
    rating: 4.9,
    reviews_count: 350,
    badge: 'CASE OF 1000',
    lead_time: '1-2 business days',
    material: '2.5 Mil Multi-Layer Virgin & Recycled Poly',
    material_options_json: JSON.stringify([
      'White Exterior / Silver Opaque Interior'
    ]),
    print_options_json: JSON.stringify([
      { id: 'plain', name: 'Plain (Unprinted)', multiplier: 1.0 }
    ]),
    sizes_json: JSON.stringify([
      '7.5" x 10.5"',
      '9" x 12"',
      '10" x 13"',
      '12" x 15.5"'
    ]),
    size_category: 'small',
    volume_pricing_json: JSON.stringify([
      { qty: 1, price: 95.00 },
      { qty: 3, price: 85.00 },
      { qty: 5, price: 77.57 }
    ]),
    specs_json: JSON.stringify({
      'Gauge': '2.5 Mil heavy-duty film',
      'Quantity per carton': '1,000 bags per case',
      'Seal': 'Tamper-evident hot-melt adhesive strip',
      'Surface': 'Writable with ballpoint pen or permanent marker; accepts label adhesive firmly'
    }),
    features_json: JSON.stringify([
      'Extreme puncture resistance for apparel and soft accessories',
      'Waterproof barrier protects against rain and spills',
      'Case packaging with easy-pull carton dispensing'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Do shipping labels stick well to these poly bags?',
        answer: 'Yes! The treated poly film ensures direct thermal labels and standard tape bond securely without peeling.'
      }
    ]),
    dieline_filename: 'SGC-Poly-Mailer-Specs.pdf',
    is_best_seller: 0,
    is_unbranded: 1,
    is_featured: 1
  },
  {
    slug: '100-compostable-polymailer',
    title: '100% Compostable Poly Mailers',
    subtitle: 'Certified Plant-Based Mailers',
    category: 'eco-friendly',
    category_name: '100% Eco-Friendly',
    description: 'Certified home and commercial compostable mailers made from cornstarch and PBAT. Break down in 180 days leaving zero toxic microplastics behind.',
    long_description: 'Our certified 100% Compostable Mailers represent the pinnacle of eco-conscious packaging. Formulated from non-GMO plant starch and PBAT biodegradable polymers, these mailers decompose into organic biomass in home compost within 180 days.',
    starting_price: 0.82,
    unit_label: '/unit',
    min_quantity: 25,
    image_url: '/images/arka/arka_asset_62.webp',
    hover_image_url: '/images/arka/custom-poly-mailers_1.webp',
    gallery_images_json: JSON.stringify([
      '/images/arka/arka_asset_62.webp',
      '/images/arka/custom-poly-mailers_1.webp'
    ]),
    rating: 4.9,
    reviews_count: 512,
    badge: '100% COMPOSTABLE',
    lead_time: '10 business days',
    material: 'Cornstarch PLA + PBAT Biopolymer',
    material_options_json: JSON.stringify([
      'Matte Black Compostable',
      'Natural Off-White Compostable'
    ]),
    print_options_json: JSON.stringify([
      { id: '1color', name: '1-Color Plant Ink Print', multiplier: 1.0 },
      { id: '2color', name: '2-Color Plant Ink Print', multiplier: 1.20 }
    ]),
    sizes_json: JSON.stringify([
      '6" x 9"',
      '10" x 13"',
      '12" x 16"'
    ]),
    size_category: 'medium',
    volume_pricing_json: JSON.stringify([
      { qty: 25, price: 1.60 },
      { qty: 100, price: 1.15 },
      { qty: 250, price: 0.95 },
      { qty: 500, price: 0.82 }
    ]),
    specs_json: JSON.stringify({
      'Certifications': 'BPI® Certified Compostable, TUV Austria OK Compost Home & Industrial',
      'Standards': 'Meets ASTM D6400 and EN 13432 requirements',
      'Decomposition': 'Breaks down fully in 90-180 days in organic soil',
      'Inks': 'Non-toxic, heavy-metal-free water inks'
    }),
    features_json: JSON.stringify([
      'Certified home compostable — decompose in garden soil',
      'Zero synthetic microplastics or phthalates',
      'Velvety matte finish with luxurious tactile feel',
      'Strong elastic stretch resists tears and rips'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Can my customers really compost these at home?',
        answer: 'Yes! They carry the OK Compost HOME certification, which means they do not require industrial composting facilities to break down.'
      }
    ]),
    dieline_filename: 'SGC-Compostable-Mailer-Dieline.pdf',
    is_best_seller: 0,
    is_unbranded: 0,
    is_featured: 1
  },
  {
    slug: 'custom-retail-boxes',
    title: 'Custom Retail Display Boxes',
    subtitle: 'Point of Purchase & Shelf Display Packaging',
    category: 'custom-packing',
    category_name: 'Specialty & Retail Boxes',
    description: 'Specially engineered retail cartons that command shelf presence. Features hanging tabs, clear PET display windows, and high-gloss spot UV finishing.',
    long_description: 'Command customer attention in brick-and-mortar retail environments. SGC Retail Display Boxes can be engineered with internal divider trays, header cards for pegboard hanging, or front-facing display cutouts.',
    starting_price: 0.52,
    unit_label: '/unit',
    min_quantity: 25,
    image_url: '/images/arka/Rectangle_1472.png',
    hover_image_url: '/images/arka/Rectangle1472_1.png',
    gallery_images_json: JSON.stringify([
      '/images/arka/Rectangle_1472.png',
      '/images/arka/Rectangle1472_1.png',
      '/images/arka/CustomGolfBallBoxes-2.png'
    ]),
    rating: 4.8,
    reviews_count: 220,
    badge: 'RETAIL READY',
    lead_time: '10-12 business days',
    material: 'SBS Cardstock with Spot UV & Matte Laminate',
    material_options_json: JSON.stringify([
      '20pt Premium SBS Cardstock',
      'Heavyweight 24pt Display Board'
    ]),
    print_options_json: JSON.stringify([
      { id: 'cmyk', name: 'High-Def CMYK Litho', multiplier: 1.0 },
      { id: 'matte_uv', name: 'Matte + Raised Gloss UV', multiplier: 1.15 }
    ]),
    sizes_json: JSON.stringify([
      '4" x 4" x 4"',
      '5" x 3" x 7"',
      '6" x 6" x 3"',
      'Custom Dimensions'
    ]),
    size_category: 'small',
    volume_pricing_json: JSON.stringify([
      { qty: 25, price: 1.90 },
      { qty: 100, price: 1.10 },
      { qty: 250, price: 0.75 },
      { qty: 500, price: 0.52 }
    ]),
    specs_json: JSON.stringify({
      'Paper Weight': '20pt to 24pt coated solid bleached board',
      'Structural Styles': 'Straight tuck, auto-lock bottom, sombrero hanging slot',
      'Finishes': 'Anti-scratch matte, high-gloss spot UV, foil accents'
    }),
    features_json: JSON.stringify([
      'Optional hanging euro-slot for retail pegs',
      'Precision die-cut windows for product visibility',
      'Sturdy structural integrity resists in-store handling'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Can you provide physical samples before production?',
        answer: 'Yes! We offer unprinted structural mockups or 1-off printed digital prototypes so you can test fitment before bulk manufacturing.'
      }
    ]),
    dieline_filename: 'SGC-Retail-Display-Dieline.pdf',
    is_best_seller: 0,
    is_unbranded: 0,
    is_featured: 0
  },
  {
    slug: 'custom-shoe-boxes',
    title: 'Custom Shoe & Footwear Boxes',
    subtitle: 'Reinforced Rigid Footwear Cartons',
    category: 'custom-packing',
    category_name: 'Specialty & Retail Boxes',
    description: 'Heavyweight shoe and sneaker boxes built to protect footwear while delivering an unboxing statement. Choose between traditional two-piece lid or drawer pull-out.',
    long_description: 'Elevate your footwear brand with reinforced structural shoe boxes. Available in classic two-piece shoe box format or modern slide-out drawer formats with custom fabric pull ribbons.',
    starting_price: 1.45,
    unit_label: '/unit',
    min_quantity: 25,
    image_url: '/images/arka/Rectangle1472_1.png',
    hover_image_url: '/images/arka/Rectangle_1472.png',
    gallery_images_json: JSON.stringify([
      '/images/arka/Rectangle1472_1.png',
      '/images/arka/Rectangle_1472.png'
    ]),
    rating: 4.9,
    reviews_count: 195,
    badge: 'REINFORCED',
    lead_time: '12 business days',
    material: 'Double Wall Corrugated Kraft or Rigid Board',
    material_options_json: JSON.stringify([
      'Reinforced B-Flute Corrugated',
      'Luxury Rigid Greyboard wrapped in Art Paper'
    ]),
    print_options_json: JSON.stringify([
      { id: 'exterior', name: 'Exterior Full Print', multiplier: 1.0 },
      { id: 'interior_exterior', name: 'Interior & Exterior Full Print', multiplier: 1.25 }
    ]),
    sizes_json: JSON.stringify([
      '12" x 8" x 4.5" (Standard Sneakers)',
      '14" x 10" x 5" (High-Tops & Boots)',
      '15" x 11" x 5.5" (Large Footwear)'
    ]),
    size_category: 'large',
    volume_pricing_json: JSON.stringify([
      { qty: 25, price: 3.50 },
      { qty: 100, price: 2.40 },
      { qty: 250, price: 1.85 },
      { qty: 500, price: 1.45 }
    ]),
    specs_json: JSON.stringify({
      'Structural Style': 'Two-piece telescoping lid or one-piece magnetic flip lid',
      'Ventilation': 'Optional precision metal or punched eyelet breathers',
      'Strength': 'Tested to support up to 50 lbs of stacking weight'
    }),
    features_json: JSON.stringify([
      'Built specifically to withstand footwear transport and stacking',
      'Custom ventilation eyelets for air circulation',
      'Vibrant edge-to-edge printing inside and out'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Can you print inside the shoe box?',
        answer: 'Yes! Interior printing is popular for showing brand stories, sizing charts, and return instructions.'
      }
    ]),
    dieline_filename: 'SGC-Shoe-Box-Dieline.pdf',
    is_best_seller: 0,
    is_unbranded: 0,
    is_featured: 0
  },
  {
    slug: 'custom-gift-boxes',
    title: 'Custom Magnetic Luxury Gift Boxes',
    subtitle: 'Magnetic Closure & Fold-Flat Rigid Boxes',
    category: 'custom-packing',
    category_name: 'Specialty & Retail Boxes',
    description: 'Premium magnetic-closure luxury gift boxes that ship flat and pop up into rigid presentation cartons. Embossed logo, ribbon pulls, and velvet-touch matte laminate.',
    long_description: 'The epitome of unboxing elegance. SGC Magnetic Luxury Gift Boxes ship flat to save 80% on freight and storage, then assemble in 5 seconds via concealed adhesive corners. Sealed with hidden neodymium magnets that click shut with satisfying precision.',
    starting_price: 1.60,
    unit_label: '/unit',
    min_quantity: 25,
    image_url: '/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png',
    hover_image_url: '/images/arka/Rectangle_1472.png',
    gallery_images_json: JSON.stringify([
      '/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png',
      '/images/arka/Rectangle_1472.png',
      '/images/arka/CustomTieBoxes-2.png'
    ]),
    rating: 4.9,
    reviews_count: 310,
    badge: 'LUXURY',
    lead_time: '12-14 business days',
    material: '1200gsm Rigid Greyboard wrapped in 157gsm Art Paper',
    material_options_json: JSON.stringify([
      'Matte Velvet Black Art Paper',
      'Pristine Matte White Art Paper',
      'Textured Linen Patterned Paper'
    ]),
    print_options_json: JSON.stringify([
      { id: 'matte_print', name: 'CMYK + Matte Velvet Lamination', multiplier: 1.0 },
      { id: 'foil_emboss', name: 'CMYK + Gold/Silver Foil Stamping', multiplier: 1.25 }
    ]),
    sizes_json: JSON.stringify([
      '8" x 8" x 3"',
      '10" x 10" x 4"',
      '12" x 10" x 4"',
      'Custom Dimensions'
    ]),
    size_category: 'medium',
    volume_pricing_json: JSON.stringify([
      { qty: 25, price: 4.20 },
      { qty: 100, price: 2.80 },
      { qty: 250, price: 2.10 },
      { qty: 500, price: 1.60 }
    ]),
    specs_json: JSON.stringify({
      'Core Board': '1200 GSM (2.0mm thickness) high-density rigid greyboard',
      'Magnets': 'Concealed high-power neodymium magnet closure',
      'Assembly': 'Instant pop-up with 4 corner 3M adhesive tabs',
      'Finishing': 'Anti-fingerprint velvet matte lamination'
    }),
    features_json: JSON.stringify([
      'Ships flat, reducing shipping and storage volume by 75%',
      'Concealed magnetic snap closure with premium tactile click',
      'Available with custom EVA foam or velvet jewelry inserts',
      'Embossed logo and hot foil stamping options'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Do magnetic boxes really arrive flat?',
        answer: 'Yes! They are precision die-cut with hidden hinges and ship completely flat. When ready to pack, you simply peel 4 adhesive strips and the box pops into a rigid 90-degree luxury carton.'
      }
    ]),
    dieline_filename: 'SGC-Magnetic-Gift-Box-Dieline.pdf',
    is_best_seller: 0,
    is_unbranded: 0,
    is_featured: 1
  },
  {
    slug: 'custom-mug-boxes',
    title: 'Custom Mug & Fragile Cartons',
    subtitle: 'Protective Drinkware Boxes with Crash-Lock Base',
    category: 'custom-packing',
    category_name: 'Specialty & Retail Boxes',
    description: 'Custom engineered drinkware cartons with crash-lock bottoms and built-in protective buffer zones to ship ceramic mugs and glasses without breakages.',
    long_description: 'Designed specifically for ceramics, candle jars, and fragile drinkware. Features an auto-lock bottom for instant assembly and interior corrugated inserts that cushion the handle and rim.',
    starting_price: 0.65,
    unit_label: '/unit',
    min_quantity: 25,
    image_url: '/images/arka/CustomMugBoxes-3.png',
    hover_image_url: '/images/arka/arka_asset_84.png',
    gallery_images_json: JSON.stringify([
      '/images/arka/CustomMugBoxes-3.png',
      '/images/arka/arka_asset_84.png'
    ]),
    rating: 4.8,
    reviews_count: 180,
    badge: 'FRAGILE SAFE',
    lead_time: '10 business days',
    material: 'E-Flute Corrugated Board (FSC® Certified)',
    material_options_json: JSON.stringify([
      'White Corrugated Cardboard',
      'Brown Natural Kraft'
    ]),
    print_options_json: JSON.stringify([
      { id: 'cmyk', name: 'Full-Color Digital Print', multiplier: 1.0 }
    ]),
    sizes_json: JSON.stringify([
      '4" x 4" x 4" (Standard 11oz Mug)',
      '4.5" x 4.5" x 4.5" (15oz Mug / Candle Jar)'
    ]),
    size_category: 'small',
    volume_pricing_json: JSON.stringify([
      { qty: 25, price: 1.85 },
      { qty: 100, price: 1.15 },
      { qty: 250, price: 0.85 },
      { qty: 500, price: 0.65 }
    ]),
    specs_json: JSON.stringify({
      'Flute Profile': 'E-Flute corrugated board',
      'Base Style': 'Auto-lock bottom (pops open instantly without tape)',
      'Buffer Room': '0.5" air buffer around rim and handle'
    }),
    features_json: JSON.stringify([
      'Drop-tested protection for ceramic mugs and glassware',
      'Crash-lock bottom saves packing time',
      'Vibrant edge-to-edge printing'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Can this box be shipped directly without an outer box?',
        answer: 'Yes! The E-flute corrugated walls are engineered to meet USPS and FedEx single-box parcel mailing standards.'
      }
    ]),
    dieline_filename: 'SGC-Mug-Box-Dieline.pdf',
    is_best_seller: 0,
    is_unbranded: 0,
    is_featured: 0
  },
  {
    slug: 'custom-phone-case-boxes',
    title: 'Custom Tech & Phone Case Boxes',
    subtitle: 'Slimline Retail Packaging with Euro-Hanger Tab',
    category: 'custom-packing',
    category_name: 'Specialty & Retail Boxes',
    description: 'Ultra-slim retail carton designed for phone cases, charging cables, screen protectors, and small consumer electronics. Includes optional PVC blister window.',
    long_description: 'Engineered for consumer tech accessories. Compact, lightweight, and sturdy paperboard with hanging tab cutout for store peg hooks and magnetic or tuck closures.',
    starting_price: 0.38,
    unit_label: '/unit',
    min_quantity: 25,
    image_url: '/images/arka/CustomPhoneCaseBoxes-3.png',
    hover_image_url: '/images/arka/custom-carton-boxes_1.webp',
    gallery_images_json: JSON.stringify([
      '/images/arka/CustomPhoneCaseBoxes-3.png',
      '/images/arka/custom-carton-boxes_1.webp'
    ]),
    rating: 4.8,
    reviews_count: 240,
    badge: 'TECH RETAIL',
    lead_time: '8-10 business days',
    material: '18pt - 22pt Solid Bleached Sulfate Paperboard',
    material_options_json: JSON.stringify([
      'Bright White SBS Cardboard',
      'Kraft Natural Board'
    ]),
    print_options_json: JSON.stringify([
      { id: 'cmyk', name: 'Full-Color CMYK Print', multiplier: 1.0 },
      { id: 'soft_touch', name: 'Soft-Touch Matte + Spot UV', multiplier: 1.20 }
    ]),
    sizes_json: JSON.stringify([
      '4" x 0.75" x 7" (Standard Smartphone)',
      '4.5" x 1" x 8" (Pro Max / Plus Phones)'
    ]),
    size_category: 'small',
    volume_pricing_json: JSON.stringify([
      { qty: 25, price: 1.50 },
      { qty: 100, price: 0.85 },
      { qty: 250, price: 0.55 },
      { qty: 500, price: 0.38 }
    ]),
    specs_json: JSON.stringify({
      'Paper Weight': '18pt (350 GSM) coated cardstock',
      'Hanging Tab': 'Integrated fold-out euro hanging slot',
      'Tray Option': 'Thermoformed biodegradable PET insert tray'
    }),
    features_json: JSON.stringify([
      'Retail hanging hook slot for standard store displays',
      'Precision foil stamping and tactile spot gloss',
      'Custom internal tray locks device securely in center'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Can you provide the clear inner tray?',
        answer: 'Yes! We manufacture custom molded PET trays designed specifically for your phone case or tech accessory.'
      }
    ]),
    dieline_filename: 'SGC-Phone-Case-Dieline.pdf',
    is_best_seller: 0,
    is_unbranded: 0,
    is_featured: 0
  },
  {
    slug: 'custom-lotion-boxes',
    title: 'Custom Cosmetic & Lotion Cartons',
    subtitle: 'Luxury Skincare Cartons with Foil Stamping',
    category: 'product-boxes',
    category_name: 'Product Boxes',
    description: 'Tall, slender retail cartons designed for cosmetic serum bottles, perfume, essential oils, and dropper vials. Features foil embellishments and secure lock bottoms.',
    long_description: 'Designed to match the high standards of prestige beauty and apothecary brands. Featuring clean tuck flaps, anti-scratch coatings, and metallic foil stamping for high-end luxury appeal.',
    starting_price: 0.35,
    unit_label: '/unit',
    min_quantity: 25,
    image_url: '/images/arka/CustomLotionBoxes-2_2.png',
    hover_image_url: '/images/arka/custom-carton-boxes_1.webp',
    gallery_images_json: JSON.stringify([
      '/images/arka/CustomLotionBoxes-2_2.png',
      '/images/arka/custom-carton-boxes_1.webp'
    ]),
    rating: 4.9,
    reviews_count: 380,
    badge: 'BEAUTY CARTON',
    lead_time: '8-10 business days',
    material: '18pt Virgin SBS Paperboard',
    material_options_json: JSON.stringify([
      '18pt SBS Virgin White',
      'Kraft Natural Paperboard'
    ]),
    print_options_json: JSON.stringify([
      { id: 'cmyk', name: 'Full-Color CMYK Print', multiplier: 1.0 },
      { id: 'foil', name: 'CMYK + Hot Gold/Rose Gold Foil', multiplier: 1.25 }
    ]),
    sizes_json: JSON.stringify([
      '1.75" x 1.75" x 4.5" (30ml Dropper)',
      '2" x 2" x 5.5" (50ml Bottle)',
      '2.5" x 2.5" x 6.5" (100ml Lotion)'
    ]),
    size_category: 'small',
    volume_pricing_json: JSON.stringify([
      { qty: 25, price: 1.40 },
      { qty: 100, price: 0.78 },
      { qty: 250, price: 0.48 },
      { qty: 500, price: 0.35 }
    ]),
    specs_json: JSON.stringify({
      'Paper Weight': '18pt SBS virgin board with high rigidity',
      'Safety': 'FDA indirect food & cosmetic compliance',
      'Coating': 'Matte velvet lamination with anti-scuff treatment'
    }),
    features_json: JSON.stringify([
      'Perfect fit for dropper bottles and cosmetic pumps',
      'Snug tuck end flap keeps heavy glass bottles secure',
      'Foil stamping and blind debossing available'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Will heavy glass dropper bottles tear the bottom flap?',
        answer: 'Our auto-lock and crash-lock carton bottoms are reinforced to support glass bottles up to 16 oz without popping open.'
      }
    ]),
    dieline_filename: 'SGC-Cosmetic-Carton-Dieline.pdf',
    is_best_seller: 0,
    is_unbranded: 0,
    is_featured: 0
  },
  {
    slug: 'custom-tie-boxes',
    title: 'Custom Apparel & Accessory Boxes',
    subtitle: 'Two-Piece Telescoping Luxury Cartons',
    category: 'custom-packing',
    category_name: 'Specialty & Retail Boxes',
    description: 'Sleek two-piece rigid boxes designed for ties, watches, scarves, leather wallets, and men’s accessories. Premium rigid chipboard lined with colored art paper.',
    long_description: 'Give upscale accessories the packaging they deserve. Rigid chipboard structure with telescoping lid creates a luxurious, tactile reveal every time.',
    starting_price: 1.25,
    unit_label: '/unit',
    min_quantity: 25,
    image_url: '/images/arka/CustomTieBoxes-2.png',
    hover_image_url: '/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png',
    gallery_images_json: JSON.stringify([
      '/images/arka/CustomTieBoxes-2.png',
      '/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png'
    ]),
    rating: 4.8,
    reviews_count: 165,
    badge: 'LUXURY APPAREL',
    lead_time: '12 business days',
    material: '1000gsm Rigid Chipboard wrapped in Art Paper',
    material_options_json: JSON.stringify([
      'Matte Black Textured Paper',
      'Bright White Smooth Paper'
    ]),
    print_options_json: JSON.stringify([
      { id: 'foil', name: 'Hot Foil Stamped Logo (Gold/Silver)', multiplier: 1.0 },
      { id: 'fullcmyk', name: 'Full-Color Printed Art Wrap', multiplier: 1.20 }
    ]),
    sizes_json: JSON.stringify([
      '11.5" x 3.5" x 1.25" (Necktie / Scarf)',
      '5" x 5" x 3" (Watch / Cufflinks / Wallet)'
    ]),
    size_category: 'small',
    volume_pricing_json: JSON.stringify([
      { qty: 25, price: 3.20 },
      { qty: 100, price: 2.10 },
      { qty: 250, price: 1.60 },
      { qty: 500, price: 1.25 }
    ]),
    specs_json: JSON.stringify({
      'Core Board': '1000 GSM rigid recycled chipboard',
      'Style': '2-piece shoulder box or telescoping lid',
      'Insert': 'Optional die-cut foam or velvet cushion'
    }),
    features_json: JSON.stringify([
      'Unbendable rigid board keeps accessories pristine',
      'Smooth friction-fit lid creates a satisfying slide reveal',
      'Completely recyclable paperboard structure'
    ]),
    faqs_json: JSON.stringify([
      {
        question: 'Can you include a foam or velvet insert for watches?',
        answer: 'Yes! We cut custom high-density EVA foam inserts lined with velvet or micro-suede to hold watches, ties, and accessories firmly.'
      }
    ]),
    dieline_filename: 'SGC-Accessory-Box-Dieline.pdf',
    is_best_seller: 0,
    is_unbranded: 0,
    is_featured: 0
  }
];

for (const prod of products) {
  insertProduct.run(prod);
}

const insertReview = db.prepare(`
  INSERT INTO reviews (product_slug, author, rating, title, content, company_name, date, is_verified)
  VALUES (@product_slug, @author, @rating, @title, @content, @company_name, @date, @is_verified)
`);

const reviews = [
  {
    product_slug: 'custom-mailer-boxes',
    author: 'Sarah M.',
    rating: 5,
    title: 'Exceptional print quality and low minimums!',
    content: 'We launched our new skincare line with SGC Printing Solutions. Being able to order only 50 boxes initially was a life-saver for cash flow. The print on the kraft inside and out is immaculate.',
    company_name: 'Glow Ritual Skincare',
    date: '2 weeks ago',
    is_verified: 1
  },
  {
    product_slug: 'custom-mailer-boxes',
    author: 'David L.',
    rating: 5,
    title: 'Our customers literally rave about our unboxing.',
    content: 'The custom mailers fit our apparel like a glove. The 3D tool made it so simple to design, and delivery was 3 days ahead of the quoted date.',
    company_name: 'Threads & Co',
    date: '1 month ago',
    is_verified: 1
  },
  {
    product_slug: 'custom-mailer-boxes',
    author: 'Jessica T.',
    rating: 5,
    title: 'Colors matched our Pantone swatches perfectly.',
    content: 'Digital printing on corrugated can sometimes look washed out, but SGC’s CMYK print was rich, deep, and razor-sharp. Our branding looks top tier.',
    company_name: 'Aura Candle Studio',
    date: '3 weeks ago',
    is_verified: 1
  },
  {
    product_slug: 'custom-shipping-boxes',
    author: 'Elena R.',
    rating: 5,
    title: 'Solid construction, zero damaged shipments.',
    content: 'We ship heavy glass bottles and ceramics across the US. Zero crushed boxes so far. The brand colors match our hex codes accurately.',
    company_name: 'Studio Terra Ceramics',
    date: '3 weeks ago',
    is_verified: 1
  },
  {
    product_slug: 'custom-shipping-boxes',
    author: 'Marcus Vance',
    rating: 5,
    title: 'Heavy duty boxes that survived cross-country freight.',
    content: 'We pack 40 lbs of automotive gear in each carton. Not a single puncture or corner seam blowout. SGC delivers top industrial strength.',
    company_name: 'Apex Motor Works',
    date: '1 month ago',
    is_verified: 1
  },
  {
    product_slug: 'custom-carton-boxes',
    author: 'Dr. Michael Chen',
    rating: 5,
    title: 'Flawless folding cartons for our supplement line.',
    content: 'The soft-touch coating feels incredible in your hand and the spot UV makes our logo pop under retail lighting. Highly recommended!',
    company_name: 'NutriPure Lab',
    date: '2 weeks ago',
    is_verified: 1
  },
  {
    product_slug: 'custom-poly-mailer',
    author: 'Marcus K.',
    rating: 5,
    title: 'Eco-friendly and totally durable.',
    content: 'Our customers care deeply about sustainability. Having 100% recycled poly mailers printed with our logo helped boost our brand credibility tremendously.',
    company_name: 'EcoAthletics',
    date: '2 months ago',
    is_verified: 1
  },
  {
    product_slug: 'custom-tissue-paper',
    author: 'Chloe B.',
    rating: 5,
    title: 'The perfect finishing touch.',
    content: 'The tissue paper feels luxurious and crisp. Doesn’t tear easily and the repeat logo pattern is razor sharp.',
    company_name: 'Velvet Rose Boutique',
    date: '1 month ago',
    is_verified: 1
  },
  {
    product_slug: 'custom-gift-boxes',
    author: 'Julian Thorne',
    rating: 5,
    title: 'The magnetic click is pure satisfaction.',
    content: 'Shipping these flat saved us hundreds in freight costs. When assembled, they feel like 1-piece solid luxury boxes. Our corporate clients were thrilled.',
    company_name: 'Thorne & Cross Luxury Goods',
    date: '3 weeks ago',
    is_verified: 1
  },
  {
    product_slug: '100-compostable-polymailer',
    author: 'Amara Patel',
    rating: 5,
    title: 'True compostable mailers with zero plastic smell.',
    content: 'They feel silky smooth and our customers love sharing photos of them composting the packaging in their backyards. Amazing product!',
    company_name: 'EarthFirst Apparel',
    date: '1 month ago',
    is_verified: 1
  }
];

for (const rev of reviews) {
  insertReview.run(rev);
}

console.log(`Successfully seeded ${categories.length} categories, ${products.length} products, and ${reviews.length} reviews.`);
db.close();
