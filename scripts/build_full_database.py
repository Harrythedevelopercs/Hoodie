import sqlite3
import json
import os

db_path = os.path.join(os.path.dirname(__file__), '../data/products.db')
conn = sqlite3.connect(db_path)
cursor = conn.cursor()

# Enable WAL
cursor.execute('PRAGMA journal_mode = WAL;')

cursor.executescript('''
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
''')

# Categories (16 collections)
categories = [
    ("custom-boxes", "Custom Boxes", "Fully branded custom mailer and shipping boxes engineered for e-commerce, D2C, and retail.", "Premium unboxing experiences with low 10-unit MOQs and vibrant full-color printing.", "/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png", 1),
    ("mailer-boxes", "Mailer Boxes", "Corrugated tab-lock mailers designed to withstand transit while elevating your unboxing moment.", "The #1 packaging choice for subscription brands, cosmetics, apparel, and direct delivery.", "/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png", 2),
    ("shipping-boxes", "Shipping Boxes", "Heavy-duty corrugated shipping cartons built for bulk distribution, freight, and safe transport.", "Engineered with 32 ECT to 44 ECT burst-resistant corrugated fluting for complete cargo protection.", "/images/arka/custom-boxes-shipper.png", 3),
    ("poly-mailers", "Poly & Bubble Mailers", "Flexible, lightweight, waterproof mailers crafted from recycled plastics and compostable resins.", "Puncture-proof postal shipping bags with dual-seal adhesive strips for hassle-free returns.", "/images/arka/custom-poly-mailers_1.webp", 4),
    ("product-boxes", "Product Boxes", "Custom printed folding cartons and retail paperboard boxes that captivate customers on store shelves.", "Crisp folding carton paperboard with soft-touch matte lamination, spot UV, and hot foil stamping.", "/images/arka/custom-carton-boxes_1.webp", 5),
    ("eco-friendly", "100% Eco-Friendly", "FSC® certified, plant-based, and commercially compostable packaging made with zero toxic inks.", "Protect your products and the planet with circular materials that decompose naturally.", "/images/arka/arka_asset_62.webp", 6),
    ("unbranded", "Non-Branded Packaging", "Cost-effective plain stock kraft and white cartons ready for instant next-day fulfillment.", "Wholesale pricing, standard commercial dimensions, and no design setup fees.", "/images/arka/4ea0ec8f26a8c9c1d0017027fed0cbc6b9a7583b.png", 7),
    ("custom-packing", "Specialty & Retail Boxes", "Engineered rigid luxury boxes, display containers, shoe cartons, and gift packaging.", "Sophisticated magnetic-closure rigid boxes and custom foam inserts tailored to luxury merchandise.", "/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png", 8),
    ("accessories", "Tape, Tissue & Stickers", "Custom gummed paper tape, acid-free branded wrapping tissue, and roll stickers.", "Complete your branded presentation down to the finest tactile details.", "/images/arka/brand-tissue-paper.png", 9),
    ("blank-boxes-and-poly-mailers", "Blank Boxes & Mailers", "Stock cartons and unprinted shipping bags for high-velocity fulfillment centers.", "Wholesale pallet and bundle pricing with same-day dispatch.", "/images/arka/7e1f37f23249967a832c72ae4946b5c6226e86ca.png", 10),
    ("custom-accessories", "Custom Accessories", "Tissue wrap, packaging tape, and roll stickers to seal your unboxing experience.", "High-adhesion tape, vibrant stickers, and pH-neutral wrapping paper.", "/images/arka/brand-sticker.png", 11),
    ("all", "All Packaging", "Our complete collection of custom and stock packaging solutions.", "Over 35 sustainable packaging options with low 10-unit MOQs.", "/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png", 12),
    ("boxes-by-sizes", "Boxes by Sizes", "Packaging organized by dimensions: Small (under 8\"), Medium (8\"-12\"), Large (12\"+).", "Find the perfect volumetric fit for your parcel and save on dimensional weight fees.", "/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png", 13),
    ("custom-cosmetic-packaging", "Cosmetics & Skincare", "Prestige folding cartons, lotion boxes, perfume packaging, and serum cartons.", "Spot UV, foil stamping, and soft-touch velvet lamination for beauty brands.", "/images/arka/CustomLotionBoxes-2_2.png", 14),
    ("custom-clothing-packaging", "Clothing & Apparel", "Poly mailers, apparel mailer boxes, shoe boxes, and garment bags for fashion labels.", "Waterproof flexible mailers and sturdy presentation cartons for soft goods.", "/images/arka/custom-poly-mailers_1.webp", 15),
    ("custom-food-packaging", "Food & Beverage", "FDA-compliant direct and indirect food packaging, pizza boxes, and bakery cartons.", "Grease-resistant liners, soy-based food-safe inks, and thermal insulation.", "/images/arka/CustomMugBoxes-3.png", 16)
]

cursor.executemany('''
  INSERT INTO categories (id, name, description, tagline, hero_image, display_order)
  VALUES (?, ?, ?, ?, ?, ?)
''', categories)

print("Categories seeded:", len(categories))

# Helper to create volume tiers
def tiers(p10, p50, p100, p250, p500, p1000):
    return json.dumps([
        {"qty": 10, "price": p10},
        {"qty": 50, "price": p50},
        {"qty": 100, "price": p100},
        {"qty": 250, "price": p250},
        {"qty": 500, "price": p500},
        {"qty": 1000, "price": p1000}
    ])

def print_opts_std():
    return json.dumps([
        {"id": "outside", "name": "Outside Only", "multiplier": 1.0},
        {"id": "inside", "name": "Inside Only", "multiplier": 1.05},
        {"id": "both", "name": "Inside & Outside", "multiplier": 1.25}
    ])

def print_opts_single():
    return json.dumps([
        {"id": "cmyk", "name": "Full-Color Print", "multiplier": 1.0}
    ])

products = [
    # 1. Custom Mailer Boxes
    (
        "custom-mailer-boxes", "Custom Mailer Boxes", "Roll-End Tab-Lock Corrugated Mailers",
        "custom-boxes", "Custom Boxes",
        "Eco-friendly and sustainable, the preferred packaging choice for Direct-to-Consumer brands. Manufactured with heavy-duty corrugated board with high-definition interior and exterior printing.",
        "Our Custom Mailer Boxes deliver an unforgettable unboxing experience while safeguarding your products during transit. Engineered with interlocking side flaps and front dust wings, these boxes lock shut securely without requiring tape. Printed using high-resolution digital CMYK technology on FSC-certified corrugated flute.",
        1.14, "/unit", 10,
        "/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png",
        "/images/arka/arka_asset_65.png",
        json.dumps(["/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png", "/images/arka/arka_asset_65.png", "/images/arka/arka_asset_67.png", "/images/arka/arka_asset_72.png"]),
        4.9, 1420, "BEST SELLER", "10 business days",
        "E-flute / B-flute Corrugated Cardboard (FSC® Certified)",
        json.dumps(["Standard White Corrugated", "Natural Brown Kraft", "Bleached Super-White Gloss", "Premium Soft-Touch Matte"]),
        print_opts_std(),
        json.dumps(['6" x 4" x 3"', '8" x 6" x 4"', '9" x 6" x 4"', '10" x 7" x 3"', '12" x 9" x 4"', "Custom Size"]),
        "medium", tiers(3.20, 2.45, 1.85, 1.45, 1.25, 1.14),
        json.dumps({"Flute Profile": 'E-Flute (1/16") or B-Flute (1/8")', "Board Strength": "32 ECT (holds up to 30 lbs)", "Printing": "High-Definition CMYK", "Recyclability": "100% Curbside Recyclable"}),
        json.dumps(["Low 10-unit MOQ", "Full interior & exterior print", "Self-locking RETF design", "FSC certified eco-corrugated"]),
        json.dumps([{"question": "Do I need tape?", "answer": "No, tab-lock wings snap shut securely without tape."}]),
        "SGC-Mailer-Box-Dieline.pdf", 1, 0, 1
    ),
    # 2. Custom Shipping Boxes
    (
        "custom-shipping-boxes", "Custom Shipping Boxes", "Heavy-Duty Corrugated Shippers (RSC)",
        "shipping-boxes", "Shipping Boxes",
        "Sturdy, protective corrugated boxes designed to withstand shipping transit while showcasing your custom brand artwork boldly. Perfect for heavier items, subscription boxes, and wholesale shipments.",
        "Built for maximum durability and transit security, SGC Custom Shipping Boxes are regular slotted containers (RSC) engineered from rigid C-flute or double-wall corrugated fiberboard.",
        0.85, "/unit", 10,
        "/images/arka/custom-boxes-shipper.png",
        "/images/arka/arka_asset_78.png",
        json.dumps(["/images/arka/custom-boxes-shipper.png", "/images/arka/arka_asset_78.png", "/images/arka/arka_asset_80.png"]),
        4.8, 980, "HEAVY DUTY", "10-12 business days",
        "C-flute / B-flute Kraft Corrugated (100% Recyclable)",
        json.dumps(["Standard Kraft (Brown)", "Oyster White Corrugated", "Heavy Double-Wall 44 ECT"]),
        print_opts_std(),
        json.dumps(['8" x 8" x 8"', '10" x 10" x 10"', '12" x 12" x 6"', '14" x 14" x 14"', '16" x 12" x 8"', "Custom Size"]),
        "large", tiers(2.80, 1.95, 1.40, 1.15, 0.95, 0.85),
        json.dumps({"Flute Profile": 'C-Flute (3/16")', "Strength": "32 ECT to 44 ECT", "Style": "Regular Slotted Carton (RSC)"}),
        json.dumps(["Puncture-resistant walls", "Carrier drop-test certified", "Flat-packed storage", "High stacking load"]),
        json.dumps([{"question": "What is the weight capacity?", "answer": "Standard 32 ECT holds up to 35 lbs; 44 ECT holds up to 65+ lbs."}]),
        "SGC-Shipping-Box-Dieline.pdf", 1, 0, 1
    ),
    # 3. Custom Folding Cartons
    (
        "custom-carton-boxes", "Custom Folding Cartons", "Premium Retail Product Cartons",
        "product-boxes", "Product Boxes",
        "Sleek, lightweight paperboard boxes tailor-made for cosmetics, skincare, vitamins, and premium retail displays. Features rich vibrant color printing, embossing, and foil options.",
        "Crafted from premium solid bleached sulfate (SBS) paperboard with straight tuck end (STE) or auto-lock bottom construction.",
        0.42, "/unit", 10,
        "/images/arka/custom-carton-boxes_1.webp",
        "/images/arka/arka_asset_58.webp",
        json.dumps(["/images/arka/custom-carton-boxes_1.webp", "/images/arka/arka_asset_58.webp", "/images/arka/CustomLotionBoxes-2_2.png"]),
        4.9, 730, "POPULAR", "8-10 business days",
        "18pt - 24pt SBS Paperboard (FSC® Certified)",
        json.dumps(["18pt SBS Bright White", "24pt Heavyweight SBS", "18pt Kraft Paperboard"]),
        print_opts_single(),
        json.dumps(['3" x 3" x 5"', '4" x 2" x 6"', '5" x 5" x 2"', '2.5" x 2.5" x 4"', "Custom Size"]),
        "small", tiers(1.80, 1.10, 0.75, 0.58, 0.48, 0.42),
        json.dumps({"Paper Stock": "18pt (350 GSM) SBS Cardstock", "Closure": "Straight Tuck End (STE)", "Certifications": "FSC Mix, FDA Indirect Food Safe"}),
        json.dumps(["Ultra-crisp folding lines", "Soft-touch matte & gloss spot UV", "Vibrant 1200 DPI litho print"]),
        json.dumps([{"question": "Can I add a clear window?", "answer": "Yes, PET and biodegradable cellulose window films are available."}]),
        "SGC-Folding-Carton-Dieline.pdf", 1, 0, 1
    ),
    # 4. Custom Poly Mailers
    (
        "custom-poly-mailer", "Custom Poly Mailers", "Waterproof Flexible Brand Mailers",
        "poly-mailers", "Poly & Bubble Mailers",
        "Durable, waterproof, and tear-resistant poly mailers engineered for soft goods, apparel, and merchandise. Available in recycled and compostable resin blends with dual adhesive peel strips.",
        "Engineered for modern e-commerce apparel and soft goods brands, our Custom Poly Mailers combine featherweight shipping economics with robust waterproof protection.",
        0.68, "/unit", 10,
        "/images/arka/custom-poly-mailers_1.webp",
        "/images/arka/arka_asset_62.webp",
        json.dumps(["/images/arka/custom-poly-mailers_1.webp", "/images/arka/arka_asset_62.webp"]),
        4.8, 640, "WEATHERPROOF", "10 business days",
        "100% Recycled Low-Density Polyethylene (LDPE)",
        json.dumps(["100% Recycled LDPE", "Plant-Based Resin Blend"]),
        print_opts_single(),
        json.dumps(['6" x 9"', '9" x 12"', '12" x 15.5"', '14" x 19"']),
        "medium", tiers(1.95, 1.35, 0.98, 0.82, 0.74, 0.68),
        json.dumps({"Thickness": "2.5 Mil Gauge", "Closure": "Dual adhesive strip for returns", "Opacity": "100% Opaque interior"}),
        json.dumps(["100% Waterproof", "Dual tear strips for easy returns", "Ultra-light postage savings"]),
        json.dumps([{"question": "Are these recyclable?", "answer": "Yes, curbside recycle-ready at standard store drop-off bins."}]),
        "SGC-Poly-Mailer-Dieline.pdf", 1, 0, 1
    ),
    # 5. Custom Tissue Paper
    (
        "custom-tissue-paper", "Custom Tissue Paper", "Acid-Free Printed Wrapping Tissue",
        "accessories", "Tape, Tissue & Stickers",
        "Elevate your unboxing experience with custom patterned tissue paper. Made with 100% FSC-certified acid-free paper and eco-friendly soy-based inks that leave a lasting impression.",
        "Wrap items in sheer tactile luxury. FSC-certified pH-neutral translucent paper that never tarnishes jewelry or leaves ink residue.",
        2.83, "/unit", 10,
        "/images/arka/custom-tissue-paper_1_42089469-617c-4aa1-af99-1df36f4c2531.webp",
        "/images/arka/brand-tissue-paper.png",
        json.dumps(["/images/arka/custom-tissue-paper_1_42089469-617c-4aa1-af99-1df36f4c2531.webp", "/images/arka/brand-tissue-paper.png"]),
        4.9, 860, "LUXURY TOUCH", "7-10 business days",
        "10lb - 17lb FSC® Certified Acid-Free Tissue Paper",
        json.dumps(["17lb Translucent White", "10lb Ultra-Lightweight", "Natural Kraft Tissue"]),
        print_opts_single(),
        json.dumps(['15" x 20"', '20" x 30"']),
        "small", tiers(4.50, 3.80, 3.20, 2.95, 2.83, 2.83),
        json.dumps({"Weight": "17lb (28 GSM)", "Acid-Free": "Yes, 100% pH Neutral", "Inks": "Soy-based bleed resistant"}),
        json.dumps(["Crisp luxury crinkle", "Step & repeat pattern print", "Non-smudge soy inks"]),
        json.dumps([{"question": "Will ink bleed on clothes?", "answer": "No, our soy inks are cured and non-bleeding."}]),
        "SGC-Tissue-Dieline.pdf", 1, 0, 1
    ),
    # 6. Custom Packing Tape
    (
        "custom-tape", "Custom Packing Tape", "Reinforced Water-Activated Paper Tape",
        "accessories", "Tape, Tissue & Stickers",
        "High-adhesion water-activated gummed paper tape embedded with fiberglass filaments. Tamper-evident, 100% recyclable, and printed with crisp waterproof inks.",
        "Bonds permanently to carton fibers to create a tamper-evident seal that prevents pilfering.",
        9.50, "/roll", 6,
        "/images/arka/brand-tissue-paper.png",
        "/images/arka/arka_asset_87.png",
        json.dumps(["/images/arka/brand-tissue-paper.png", "/images/arka/arka_asset_87.png"]),
        4.8, 420, "TAMPER EVIDENT", "7-10 business days",
        "Reinforced Kraft Paper with Natural Starch Adhesive",
        json.dumps(["Natural Brown Kraft", "Bright Bleached White"]),
        print_opts_single(),
        json.dumps(['2.8" x 375 ft roll', '2.8" x 450 ft roll']),
        "small", json.dumps([{"qty": 6, "price": 18.00}, {"qty": 12, "price": 14.50}, {"qty": 24, "price": 11.20}, {"qty": 48, "price": 9.50}]),
        json.dumps({"Width": '2.8" (72mm)', "Adhesive": "Cornstarch water-activated", "Reinforcement": "Fiberglass cross-weave"}),
        json.dumps(["Tamper-evident seal", "Recyclable with the box", "Extreme temperature resistant"]),
        json.dumps([{"question": "Do I need a dispenser?", "answer": "You can use an automatic tape dispenser or simply apply with a damp sponge."}]),
        "SGC-Tape-Dieline.pdf", 0, 0, 1
    ),
    # 7. Custom Stickers & Roll Labels
    (
        "custom-stickers", "Custom Roll Stickers & Labels", "Roll Labels & Die-Cut Vinyl Stickers",
        "accessories", "Tape, Tissue & Stickers",
        "Durable weather-resistant vinyl stickers and roll labels. Perfect for sealing tissue wrap, branding standard shippers, or handing out as promotional swag.",
        "Printed in high-definition CMYK with scratch-resistant and waterproof UV matte or gloss lamination.",
        0.15, "/unit", 50,
        "/images/arka/brand-sticker.png",
        "/images/arka/arka_asset_51.png",
        json.dumps(["/images/arka/brand-sticker.png", "/images/arka/arka_asset_51.png"]),
        4.9, 890, "WEATHERPROOF", "5-7 business days",
        "White Vinyl / Clear Film / Kraft Paper with UV Lamination",
        json.dumps(["Matte White Vinyl", "Gloss White Vinyl", "Kraft Paper", "Clear Transparent Film"]),
        print_opts_single(),
        json.dumps(['2" x 2" Circle', '3" x 3" Square', '4" x 2" Rectangle', "Custom Die Cut Shape"]),
        "small", json.dumps([{"qty": 50, "price": 0.65}, {"qty": 100, "price": 0.42}, {"qty": 250, "price": 0.28}, {"qty": 500, "price": 0.20}, {"qty": 1000, "price": 0.15}]),
        json.dumps({"Lamination": "UV Matte or Gloss", "Adhesive": "Permanent acrylic", "Format": "Rolls or die-cut singles"}),
        json.dumps(["Waterproof and scratch-proof", "Precision die-cut contours", "Available on rolls"]),
        json.dumps([{"question": "Are stickers waterproof?", "answer": "Yes, our vinyl stickers resist rain, oils, and sunlight."}]),
        "SGC-Sticker-Dieline.pdf", 0, 0, 1
    ),
    # 8. Unbranded Mailer Boxes
    (
        "blank-mailer", "Unbranded Mailer Boxes", "Plain Kraft & White Tab-Lock Mailers",
        "unbranded", "Non-Branded Packaging",
        "High-quality plain kraft and white mailer boxes with no minimum branding. Ships flat and fast, offering clean minimalist presentation for brands that prefer simplicity or sticker branding.",
        "In stock and ready to dispatch within 24 hours. The same rugged 32 ECT corrugated quality as our custom mailers.",
        0.72, "/unit", 25,
        "/images/arka/4ea0ec8f26a8c9c1d0017027fed0cbc6b9a7583b.png",
        "/images/arka/arka_asset_49.png",
        json.dumps(["/images/arka/4ea0ec8f26a8c9c1d0017027fed0cbc6b9a7583b.png", "/images/arka/arka_asset_49.png"]),
        4.8, 410, "READY TO SHIP", "2-3 business days",
        "Sturdy Corrugated Kraft / Bleached White",
        json.dumps(["Natural Brown Kraft", "Clean Bleached White"]),
        print_opts_single(),
        json.dumps(['7" x 5" x 2"', '8" x 6" x 4"', '9" x 6" x 4"', '10" x 7" x 3"', '12" x 9" x 4"']),
        "medium", tiers(1.45, 1.10, 0.90, 0.79, 0.72, 0.72),
        json.dumps({"Board Grade": "32 ECT E-Flute", "Dispatch": "Ships within 24-48 hours", "Recyclability": "100%"}),
        json.dumps(["No print setup required", "Ships next business day", "Perfect for stamp or sticker branding"]),
        json.dumps([{"question": "How quickly do these ship?", "answer": "Stock cartons ship from our warehouse within 24-48 hours."}]),
        "SGC-Stock-Mailer.pdf", 0, 1, 1
    ),
    # 9. Unbranded Shipping Boxes
    (
        "blank-shipper", "Unbranded Shipping Boxes", "Standard Brown Corrugated Cartons (RSC)",
        "unbranded", "Non-Branded Packaging",
        "Everyday standard kraft corrugated cartons manufactured to 32 ECT strength. Excellent for warehousing, fulfillment center bulk shipments, and e-commerce distribution.",
        "Rugged workhorse shipping boxes manufactured to strict carrier compliance standards.",
        0.55, "/unit", 25,
        "/images/arka/7e1f37f23249967a832c72ae4946b5c6226e86ca.png",
        "/images/arka/arka_asset_79.png",
        json.dumps(["/images/arka/7e1f37f23249967a832c72ae4946b5c6226e86ca.png", "/images/arka/arka_asset_79.png"]),
        4.7, 280, "BULK VALUE", "2-3 business days",
        "32 ECT Kraft Corrugated Cardboard",
        json.dumps(["Standard Brown Kraft", "Heavy Double Wall 44 ECT"]),
        print_opts_single(),
        json.dumps(['8" x 8" x 8"', '10" x 10" x 10"', '12" x 12" x 6"', '14" x 14" x 14"', '16" x 16" x 16"']),
        "large", tiers(1.25, 0.88, 0.72, 0.62, 0.55, 0.55),
        json.dumps({"Construction": "Regular Slotted Carton (RSC)", "Strength": "32 ECT Single Wall", "Origin": "Made in USA"}),
        json.dumps(["Low unit cost wholesale", "Pallet-optimized sizing", "In stock ready to ship"]),
        json.dumps([{"question": "Can I order pallets?", "answer": "Yes, we ship full pallet quantities with freight discounts."}]),
        "SGC-Stock-Shipper.pdf", 0, 1, 1
    ),
    # 10. Unbranded Bulk Poly Mailers
    (
        "blank-poly-mailers", "Unbranded Poly Mailers", "Bulk Pack of Self-Seal Shipping Bags",
        "unbranded", "Non-Branded Packaging",
        "Bulk cartons of plain grey and white opaque poly mailers. 2.5 mil thickness provides puncture protection and complete privacy. Pressure-sensitive permanent self-seal closure.",
        "High-density opaque poly bags sold in cases of 1,000 for rapid e-commerce packing.",
        77.57, "/1,000 units", 1,
        "/images/arka/7aef359f2076fea5466b6a864c694964bde89c7f.png",
        "/images/arka/custom-poly-mailers_1.webp",
        json.dumps(["/images/arka/7aef359f2076fea5466b6a864c694964bde89c7f.png"]),
        4.9, 350, "CASE OF 1000", "1-2 business days",
        "2.5 Mil Multi-Layer Virgin & Recycled Poly",
        json.dumps(["White Exterior / Silver Interior"]),
        print_opts_single(),
        json.dumps(['7.5" x 10.5"', '9" x 12"', '10" x 13"', '12" x 15.5"']),
        "small", json.dumps([{"qty": 1, "price": 95.00}, {"qty": 3, "price": 85.00}, {"qty": 5, "price": 77.57}]),
        json.dumps({"Pack Size": "1,000 per carton", "Thickness": "2.5 Mil", "Seal": "Permanent self-seal"}),
        json.dumps(["1,000 bags per box", "Waterproof & tear resistant", "Pressure-sensitive adhesive"]),
        json.dumps([{"question": "Do shipping labels stick?", "answer": "Yes, standard thermal shipping labels adhere securely."}]),
        "SGC-Stock-Poly-Specs.pdf", 0, 1, 1
    ),
    # 11. 100% Compostable Poly Mailers
    (
        "100-compostable-polymailer", "100% Compostable Poly Mailers", "Certified Plant-Based Mailers",
        "eco-friendly", "100% Eco-Friendly",
        "Certified home and commercial compostable mailers made from cornstarch and PBAT. Break down in 180 days leaving zero toxic microplastics behind.",
        "The gold standard for sustainable brands. Certified OK Compost HOME and BPI-compliant.",
        0.82, "/unit", 25,
        "/images/arka/arka_asset_62.webp",
        "/images/arka/custom-poly-mailers_1.webp",
        json.dumps(["/images/arka/arka_asset_62.webp", "/images/arka/custom-poly-mailers_1.webp"]),
        4.9, 512, "100% COMPOSTABLE", "10 business days",
        "Cornstarch PLA + PBAT Biopolymer",
        json.dumps(["Matte Black Compostable", "Natural Off-White Compostable"]),
        print_opts_single(),
        json.dumps(['6" x 9"', '10" x 13"', '12" x 16"']),
        "medium", tiers(1.60, 1.15, 0.95, 0.82, 0.82, 0.82),
        json.dumps({"Certifications": "BPI Certified, TUV Austria OK Compost HOME", "Standard": "ASTM D6400", "Decomposition": "90-180 days"}),
        json.dumps(["Home compostable certified", "Zero synthetic microplastics", "Velvety matte feel"]),
        json.dumps([{"question": "Will these degrade in storage?", "answer": "They have a shelf life of 12-18 months in dry indoor conditions."}]),
        "SGC-Compostable-Mailer.pdf", 0, 0, 1
    ),
    # 12. Custom Retail Display Boxes
    (
        "custom-retail-boxes", "Custom Retail Display Boxes", "Point of Purchase & Shelf Display Packaging",
        "custom-packing", "Specialty & Retail Boxes",
        "Specially engineered retail cartons that command shelf presence. Features hanging tabs, clear PET display windows, and high-gloss spot UV finishing.",
        "Capture customer attention in brick-and-mortar retail with precision die-cut windows and counter display cartons.",
        0.52, "/unit", 25,
        "/images/arka/Rectangle_1472.png",
        "/images/arka/Rectangle1472_1.png",
        json.dumps(["/images/arka/Rectangle_1472.png", "/images/arka/Rectangle1472_1.png"]),
        4.8, 220, "RETAIL READY", "10-12 business days",
        "SBS Cardstock with Spot UV & Matte Laminate",
        json.dumps(["20pt SBS Cardstock", "24pt Display Board"]),
        print_opts_single(),
        json.dumps(['4" x 4" x 4"', '5" x 3" x 7"', '6" x 6" x 3"']),
        "small", tiers(1.90, 1.10, 0.75, 0.52, 0.52, 0.52),
        json.dumps({"Board Grade": "20pt SBS", "Finishes": "Soft-touch matte + spot gloss UV", "Hanging Tab": "Euro-slot available"}),
        json.dumps(["Euro-slot for peg hanging", "Clear PET product window", "High-gloss spot UV"]),
        json.dumps([{"question": "Can you do custom windows?", "answer": "Yes, any window shape can be precision die-cut."}]),
        "SGC-Retail-Display.pdf", 0, 0, 0
    ),
    # 13. Custom Shoe Boxes
    (
        "custom-shoe-boxes", "Custom Shoe & Footwear Boxes", "Reinforced Rigid Footwear Cartons",
        "custom-packing", "Specialty & Retail Boxes",
        "Heavyweight shoe and sneaker boxes built to protect footwear while delivering an unboxing statement. Choose between traditional two-piece lid or drawer pull-out.",
        "Engineered with reinforced corner seams to withstand stacking weight in stockrooms.",
        1.45, "/unit", 25,
        "/images/arka/Rectangle1472_1.png",
        "/images/arka/Rectangle_1472.png",
        json.dumps(["/images/arka/Rectangle1472_1.png", "/images/arka/Rectangle_1472.png"]),
        4.9, 195, "REINFORCED", "12 business days",
        "Double Wall Corrugated Kraft or Rigid Board",
        json.dumps(["Reinforced B-Flute Corrugated", "Rigid Board Wrapped in Art Paper"]),
        print_opts_std(),
        json.dumps(['12" x 8" x 4.5"', '14" x 10" x 5"', '15" x 11" x 5.5"']),
        "large", tiers(3.50, 2.40, 1.85, 1.45, 1.45, 1.45),
        json.dumps({"Style": "Two-piece lid or drawer pull", "Capacity": "Tested to 50 lbs stacking weight"}),
        json.dumps(["Supports heavy boot and sneaker weight", "Optional ventilation eyelets", "Internal logo printing"]),
        json.dumps([{"question": "Do they ship flat?", "answer": "Yes, folding shoe cartons ship flat to save freight."}]),
        "SGC-Shoe-Box.pdf", 0, 0, 0
    ),
    # 14. Custom Magnetic Luxury Gift Boxes
    (
        "custom-gift-boxes", "Custom Magnetic Luxury Gift Boxes", "Magnetic Closure & Fold-Flat Rigid Boxes",
        "custom-packing", "Specialty & Retail Boxes",
        "Premium magnetic-closure luxury gift boxes that ship flat and pop up into rigid presentation cartons. Embossed logo, ribbon pulls, and velvet-touch matte laminate.",
        "The peak of corporate gifting and luxury D2C. Hidden neodymium magnets click shut with sensory precision.",
        1.60, "/unit", 25,
        "/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png",
        "/images/arka/Rectangle_1472.png",
        json.dumps(["/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png", "/images/arka/CustomTieBoxes-2.png"]),
        4.9, 310, "LUXURY", "12-14 business days",
        "1200gsm Rigid Greyboard wrapped in 157gsm Art Paper",
        json.dumps(["Matte Velvet Black Art Paper", "Pristine White Art Paper", "Textured Linen Paper"]),
        print_opts_single(),
        json.dumps(['8" x 8" x 3"', '10" x 10" x 4"', '12" x 10" x 4"']),
        "medium", tiers(4.20, 2.80, 2.10, 1.60, 1.60, 1.60),
        json.dumps({"Core Thickness": "1200 GSM (2.0mm greyboard)", "Magnets": "Hidden neodymium pair", "Assembly": "Instant 4-corner adhesive pop-up"}),
        json.dumps(["Ships flat to save 75% on freight", "Magnetic snap closure", "Custom foam/velvet inserts"]),
        json.dumps([{"question": "Can you do gold foil stamping?", "answer": "Yes, hot metallic gold, silver, rose gold, and debossing are available."}]),
        "SGC-Magnetic-Box.pdf", 0, 0, 1
    ),
    # 15. Custom Mug Boxes
    (
        "custom-mug-boxes", "Custom Mug & Fragile Cartons", "Protective Drinkware Boxes with Crash-Lock Base",
        "custom-packing", "Specialty & Retail Boxes",
        "Custom engineered drinkware cartons with crash-lock bottoms and built-in protective buffer zones to ship ceramic mugs and glasses without breakages.",
        "Drop-tested corrugated engineering that safeguards fragile ceramic mugs, glassware, and candle jars.",
        0.65, "/unit", 25,
        "/images/arka/CustomMugBoxes-3.png",
        "/images/arka/arka_asset_84.png",
        json.dumps(["/images/arka/CustomMugBoxes-3.png", "/images/arka/arka_asset_84.png"]),
        4.8, 180, "FRAGILE SAFE", "10 business days",
        "E-Flute Corrugated Board (FSC® Certified)",
        json.dumps(["White Corrugated", "Brown Natural Kraft"]),
        print_opts_single(),
        json.dumps(['4" x 4" x 4" (11oz Mug)', '4.5" x 4.5" x 4.5" (15oz Mug)']),
        "small", tiers(1.85, 1.15, 0.85, 0.65, 0.65, 0.65),
        json.dumps({"Base Style": "Auto crash-lock", "Protection": '0.5" air buffer around handle'}),
        json.dumps(["Pre-glued crash lock base", "Drop tested for ceramics", "Single-box postal shipping safe"]),
        json.dumps([{"question": "Can I ship this without an outer box?", "answer": "Yes, our mug carton meets single-package transit drop standards."}]),
        "SGC-Mug-Box.pdf", 0, 0, 0
    ),
    # 16. Custom Phone Case Boxes
    (
        "custom-phone-case-boxes", "Custom Tech & Phone Case Boxes", "Slimline Retail Packaging with Euro-Hanger Tab",
        "custom-packing", "Specialty & Retail Boxes",
        "Ultra-slim retail carton designed for phone cases, charging cables, screen protectors, and small consumer electronics. Includes optional PVC blister window.",
        "Engineered for consumer tech accessories with retail hanging slot and thermoformed PET tray.",
        0.38, "/unit", 25,
        "/images/arka/CustomPhoneCaseBoxes-3.png",
        "/images/arka/custom-carton-boxes_1.webp",
        json.dumps(["/images/arka/CustomPhoneCaseBoxes-3.png", "/images/arka/custom-carton-boxes_1.webp"]),
        4.8, 240, "TECH RETAIL", "8-10 business days",
        "18pt - 22pt Solid Bleached Sulfate Paperboard",
        json.dumps(["Bright White SBS", "Kraft Board"]),
        print_opts_single(),
        json.dumps(['4" x 0.75" x 7" (Standard)', '4.5" x 1" x 8" (Pro Max)']),
        "small", tiers(1.50, 0.85, 0.55, 0.38, 0.38, 0.38),
        json.dumps({"Paper Stock": "18pt SBS", "Hanging Tab": "Euro-slot hanger", "Window": "Optional clear PET"}),
        json.dumps(["Euro-hook slot for retail display", "Anti-scuff matte coating", "Custom molded insert tray"]),
        json.dumps([{"question": "Does it fit iPhone 16 Pro Max?", "answer": "Yes, our larger size accommodates all modern plus/max phones."}]),
        "SGC-Phone-Case.pdf", 0, 0, 0
    ),
    # 17. Custom Cosmetic & Lotion Cartons
    (
        "custom-lotion-boxes", "Custom Cosmetic & Lotion Cartons", "Luxury Skincare Cartons with Foil Stamping",
        "product-boxes", "Product Boxes",
        "Tall, slender retail cartons designed for cosmetic serum bottles, perfume, essential oils, and dropper vials. Features foil embellishments and secure lock bottoms.",
        "Prestige beauty packaging engineered for glass droppers, cosmetic pumps, and luxury skincare lines.",
        0.35, "/unit", 25,
        "/images/arka/CustomLotionBoxes-2_2.png",
        "/images/arka/custom-carton-boxes_1.webp",
        json.dumps(["/images/arka/CustomLotionBoxes-2_2.png", "/images/arka/custom-carton-boxes_1.webp"]),
        4.9, 380, "BEAUTY CARTON", "8-10 business days",
        "18pt Virgin SBS Paperboard",
        json.dumps(["18pt SBS Virgin White", "Kraft Natural Paperboard"]),
        print_opts_single(),
        json.dumps(['1.75" x 1.75" x 4.5" (30ml)', '2" x 2" x 5.5" (50ml)', '2.5" x 2.5" x 6.5" (100ml)']),
        "small", tiers(1.40, 0.78, 0.48, 0.35, 0.35, 0.35),
        json.dumps({"Material": "18pt SBS Virgin Board", "Safety": "FDA indirect food/cosmetic safe", "Finish": "Soft-touch matte"}),
        json.dumps(["Reinforced bottom for heavy glass", "Hot gold/silver foil accents", "Velvet-touch anti-scratch coating"]),
        json.dumps([{"question": "Will glass dropper bottles pop open?", "answer": "No, our tuck end lock and auto-lock bottoms are rated for heavy glass."}]),
        "SGC-Cosmetic-Carton.pdf", 0, 0, 0
    ),
    # 18. Custom Apparel & Accessory Boxes
    (
        "custom-tie-boxes", "Custom Apparel & Accessory Boxes", "Two-Piece Telescoping Luxury Cartons",
        "custom-packing", "Specialty & Retail Boxes",
        "Sleek two-piece rigid boxes designed for ties, watches, scarves, leather wallets, and men’s accessories. Premium rigid chipboard lined with colored art paper.",
        "Upscale presentation packaging for fine fashion accessories, leather goods, and boutique apparel.",
        1.25, "/unit", 25,
        "/images/arka/CustomTieBoxes-2.png",
        "/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png",
        json.dumps(["/images/arka/CustomTieBoxes-2.png", "/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png"]),
        4.8, 165, "LUXURY APPAREL", "12 business days",
        "1000gsm Rigid Chipboard wrapped in Art Paper",
        json.dumps(["Matte Black Textured Paper", "Bright White Smooth Paper"]),
        print_opts_single(),
        json.dumps(['11.5" x 3.5" x 1.25" (Tie/Scarf)', '5" x 5" x 3" (Wallet/Watch)']),
        "small", tiers(3.20, 2.10, 1.60, 1.25, 1.25, 1.25),
        json.dumps({"Core": "1000 GSM rigid recycled chipboard", "Style": "2-piece telescoping lid"}),
        json.dumps(["Unbendable rigid chipboard", "Friction-fit lid reveal", "Optional velvet foam cushion"]),
        json.dumps([{"question": "Can you include a foam insert?", "answer": "Yes, custom high-density EVA foam and velvet cushions are available."}]),
        "SGC-Accessory-Box.pdf", 0, 0, 0
    ),
    # 19. Custom Inserts & Dividers
    (
        "custom-inserts", "Custom Box Inserts & Dividers", "Die-Cut Corrugated & Foam Packaging Inserts",
        "custom-boxes", "Custom Boxes",
        "Precision die-cut inserts designed to immobilize and showcase bottles, electronics, cosmetics, and fragile kits inside mailer and shipping boxes.",
        "Custom engineered partitions and high-density foam cushions tailored to your exact bottle, jar, or product CAD specifications.",
        0.48, "/unit", 25,
        "/images/arka/arka_asset_72.png",
        "/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png",
        json.dumps(["/images/arka/arka_asset_72.png", "/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png"]),
        4.9, 310, "PRECISION FIT", "10 business days",
        "E-Flute Corrugated, SBS Board, or Molded Pulp",
        json.dumps(["Corrugated Kraft Insert", "White Bleached Insert", "High-Density EVA Foam", "Molded Fiber Pulp"]),
        print_opts_single(),
        json.dumps(['Fits 6" x 4" Mailer', 'Fits 9" x 6" Mailer', 'Fits 10" x 8" Mailer', "Custom Engineering"]),
        "medium", tiers(1.60, 1.10, 0.78, 0.58, 0.48, 0.48),
        json.dumps({"Accuracy": "CNC die-cut +/- 0.5mm tolerance", "Material": "Corrugated or high-density foam", "Recyclability": "100% Curbside recyclable"}),
        json.dumps(["Zero rattling or shifting in transit", "Highlights product unboxing reveal", "Engineered to your product 3D specs"]),
        json.dumps([{"question": "How do you design the cutout?", "answer": "Send us your product dimensions or CAD file, and our engineers create the dieline."}]),
        "SGC-Insert-Dieline.pdf", 0, 0, 1
    ),
    # 20. Custom Cosmetic Boxes
    (
        "custom-cosmetic-boxes", "Custom Cosmetic Boxes", "Prestige Beauty & Skincare Packaging",
        "custom-cosmetic-packaging", "Cosmetics & Skincare",
        "Luxurious cosmetic packaging designed for makeup palettes, foundations, lipsticks, and beauty essentials. Features velvet soft-touch, spot UV, and holographic foil.",
        "Tailor-made packaging for cosmetics and prestige skincare with anti-fingerprint coatings and rich color saturation.",
        0.45, "/unit", 25,
        "/images/arka/CustomLotionBoxes-2_2.png",
        "/images/arka/custom-carton-boxes_1.webp",
        json.dumps(["/images/arka/CustomLotionBoxes-2_2.png", "/images/arka/custom-carton-boxes_1.webp"]),
        4.9, 440, "PRESTIGE", "8-10 business days",
        "18pt - 24pt Premium Virgin Paperboard",
        json.dumps(["Bright White Virgin Board", "Metallic Mirrored Cardstock", "Holographic Foil Card"]),
        print_opts_single(),
        json.dumps(['2" x 2" x 4"', '3" x 3" x 2"', '5" x 4" x 1"', "Custom Size"]),
        "small", tiers(1.65, 1.05, 0.72, 0.55, 0.45, 0.45),
        json.dumps({"Finishes": "Soft-touch matte, Spot UV, Gold/Rose Gold foil", "Safety": "Cosmetic compliance certified"}),
        json.dumps(["Prestige cosmetic shelf presence", "Anti-scuff luxury velvet lamination", "Crisp fold tolerances"]),
        json.dumps([{"question": "Can you do holographic foil?", "answer": "Yes, rainbow holographic foil stamping is available."}]),
        "SGC-Cosmetic-Box-Dieline.pdf", 1, 0, 1
    ),
    # 21. Custom Jewelry Boxes
    (
        "custom-jewelry-boxes", "Custom Jewelry Boxes", "Rigid Presentation Boxes with Foam & Velvet",
        "custom-packing", "Specialty & Retail Boxes",
        "Exquisite rigid jewelry boxes for rings, necklaces, bracelets, and earrings. Lined with plush velvet cushions and custom foil stamped branding.",
        "Create an emotional reveal for fine jewelry and luxury keepsakes. Built from 1200gsm rigid greyboard.",
        1.35, "/unit", 25,
        "/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png",
        "/images/arka/CustomTieBoxes-2.png",
        json.dumps(["/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png"]),
        4.9, 390, "LUXURY KEEPSAKE", "12 business days",
        "1200gsm Rigid Board with Velvet Lining",
        json.dumps(["Matte Black Velvet Paper", "White Pearlescent Paper", "Soft Blush Pink Texture"]),
        print_opts_single(),
        json.dumps(['2.5" x 2.5" x 1.5" (Ring)', '3.5" x 3.5" x 1.5" (Pendant)', '8" x 2" x 1" (Bracelet)']),
        "small", tiers(3.80, 2.50, 1.90, 1.50, 1.35, 1.35),
        json.dumps({"Cushion": "High-density EVA foam lined with velvet", "Stamping": "Hot metallic foil logo"}),
        json.dumps(["Plush velvet ring and pendant slots", "Sturdy uncrushable rigid board", "Foil stamped brand logo"]),
        json.dumps([{"question": "Do the inserts come pre-slotted?", "answer": "Yes, we pre-cut slots for rings, necklaces, or earrings."}]),
        "SGC-Jewelry-Box-Dieline.pdf", 0, 0, 1
    ),
    # 22. Custom Soap Boxes
    (
        "custom-soap-boxes", "Custom Soap Boxes with Window", "Eco-Friendly Kraft & White Soap Packaging",
        "product-boxes", "Product Boxes",
        "Artisan soap cartons with optional circular or oval die-cut scent windows. Made with recycled kraft paperboard and water-resistant protective aqueous coating.",
        "Allow customers to see, touch, and smell your organic soap bars while keeping them protected on retail shelves.",
        0.32, "/unit", 25,
        "/images/arka/custom-carton-boxes_1.webp",
        "/images/arka/CustomLotionBoxes-2_2.png",
        json.dumps(["/images/arka/custom-carton-boxes_1.webp"]),
        4.8, 290, "ARTISAN", "8 business days",
        "18pt Recycled Kraft or SBS White Board",
        json.dumps(["100% Recycled Kraft", "Virgin Bright White SBS"]),
        print_opts_single(),
        json.dumps(['3.5" x 2.5" x 1.25" (Standard Bar)', '3.75" x 2.75" x 1.5" (Chunky Bar)']),
        "small", tiers(1.30, 0.70, 0.45, 0.35, 0.32, 0.32),
        json.dumps({"Coating": "Water-resistant aqueous coating", "Window": "Open die-cut or clear biodegradable film"}),
        json.dumps(["Open cutout allows scent inspection", "Aqueous water-resistant barrier", "Low 25-unit minimums"]),
        json.dumps([{"question": "Will essential oils soften the box?", "answer": "Our aqueous protective barrier prevents oils from penetrating the paperboard."}]),
        "SGC-Soap-Box-Dieline.pdf", 0, 0, 0
    ),
    # 23. Custom Pizza Boxes
    (
        "custom-pizza-boxes", "Custom Pizza Boxes", "Grease-Resistant Corrugated Pizza Cartons",
        "custom-food-packaging", "Food & Beverage",
        "Food-safe certified B-flute and E-flute corrugated pizza boxes. Features grease-resistant virgin kraft liners, steam ventilation tabs, and bold food-safe soy printing.",
        "Elevate your pizzeria, bakery, or gourmet delivery with branded corrugated pizza cartons that keep food piping hot and crisp.",
        0.58, "/unit", 25,
        "/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png",
        "/images/arka/custom-boxes-shipper.png",
        json.dumps(["/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png"]),
        4.9, 410, "FOOD SAFE", "10 business days",
        "FDA-Compliant Virgin Kraft Corrugated",
        json.dumps(["Natural Kraft Corrugated", "Bleached White Corrugated"]),
        print_opts_std(),
        json.dumps(['10" x 10" x 1.75"', '12" x 12" x 1.75"', '14" x 14" x 2"', '16" x 16" x 2"']),
        "large", tiers(1.80, 1.15, 0.85, 0.68, 0.58, 0.58),
        json.dumps({"Safety": "FDA Direct Food Contact Certified", "Flute": "B-Flute / E-Flute rigid", "Inks": "100% Non-toxic food safe"}),
        json.dumps(["FDA direct food contact compliant", "Side steam release vents", "Strong stacking strength for delivery"]),
        json.dumps([{"question": "Can I print inside the lid?", "answer": "Yes, our food-grade inks allow vibrant printing inside the box lid."}]),
        "SGC-Pizza-Box-Dieline.pdf", 0, 0, 1
    ),
    # 24. Custom Food & Bakery Boxes
    (
        "custom-food-boxes", "Custom Bakery & Food Boxes", "Auto-Popup Pastry & Takeout Cartons",
        "custom-food-packaging", "Food & Beverage",
        "Auto-lock pop-up bakery and takeout boxes for cupcakes, donuts, cookies, and gourmet treats. Certified FDA greaseproof barrier with crystal-clear view windows.",
        "Pop open in 1 second. Clean food-grade paperboard that keeps pastries, cakes, and confections intact and pristine.",
        0.44, "/unit", 25,
        "/images/arka/custom-carton-boxes_1.webp",
        "/images/arka/Rectangle_1472.png",
        json.dumps(["/images/arka/custom-carton-boxes_1.webp"]),
        4.8, 320, "FOOD GRADE", "8-10 business days",
        "FDA Grease-Resistant Virgin Paperboard",
        json.dumps(["Bleached White SBS", "Natural Kraft"]),
        print_opts_single(),
        json.dumps(['6" x 6" x 3"', '8" x 8" x 4"', '9" x 9" x 4"', '10" x 10" x 5"']),
        "medium", tiers(1.50, 0.95, 0.65, 0.50, 0.44, 0.44),
        json.dumps({"Grease Resistance": "Plant-wax grease barrier", "Window": "Cellulose anti-fog window", "Safety": "FDA Title 21 food contact"}),
        json.dumps(["1-second auto pop-up assembly", "Anti-fog clear window", "Grease-resistant interior coating"]),
        json.dumps([{"question": "Are these safe for warm pastries?", "answer": "Yes, rated for warm bakery goods up to 180°F."}]),
        "SGC-Bakery-Box-Dieline.pdf", 0, 0, 0
    ),
    # 25. Custom Toy & Game Boxes
    (
        "custom-toy-boxes", "Custom Toy & Game Boxes", "Rigid Game & Action Figure Display Boxes",
        "custom-packing", "Specialty & Retail Boxes",
        "High-durability retail packaging for board games, puzzles, figurines, and children’s toys. Heavyweight paperboard with puncture-proof window film.",
        "Engineered to withstand enthusiastic retail handling while highlighting toys with vibrant high-gloss CMYK graphics.",
        0.62, "/unit", 25,
        "/images/arka/Rectangle_1472.png",
        "/images/arka/custom-carton-boxes_1.webp",
        json.dumps(["/images/arka/Rectangle_1472.png"]),
        4.8, 175, "TOY SAFE", "10-12 business days",
        "24pt Heavyweight SBS Board with High Gloss UV",
        json.dumps(["24pt SBS Cardstock", "Heavy Corrugated Display"]),
        print_opts_single(),
        json.dumps(['6" x 4" x 8"', '8" x 8" x 2" (Game Box)', '10" x 6" x 4"']),
        "medium", tiers(2.10, 1.35, 0.95, 0.72, 0.62, 0.62),
        json.dumps({"Safety": "ASTM F963 Toy Safety compliant inks", "Window": "Heavy 0.3mm clear PET", "Durability": "Reinforced corners"}),
        json.dumps(["Certified child-safe non-toxic inks", "Reinforced corner durability", "High-gloss protective coating"]),
        json.dumps([{"question": "Are inks toy safety tested?", "answer": "Yes, our inks pass ASTM F963 and CPSIA testing."}]),
        "SGC-Toy-Box-Dieline.pdf", 0, 0, 0
    ),
    # 26. Custom Wig & Hair Extension Boxes
    (
        "custom-wig-boxes", "Custom Luxury Wig & Hair Boxes", "Sliding Drawer & Flip-Top Hair Packaging",
        "custom-clothing-packaging", "Clothing & Apparel",
        "Prestige packaging for human hair extensions, wigs, and salon bundles. Features satin pull ribbons, clear windows, and luxurious embossed branding.",
        "The gold standard for beauty and hair brands. Protects hair texture and length while delivering high unboxing glamour.",
        1.40, "/unit", 25,
        "/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png",
        "/images/arka/CustomTieBoxes-2.png",
        json.dumps(["/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png"]),
        4.9, 280, "HAIR LUXURY", "12 business days",
        "Rigid Chipboard wrapped in Soft Art Paper",
        json.dumps(["Matte Black Velvet Touch", "Rose Gold Mirrored Wrap", "Pristine White Gloss"]),
        print_opts_single(),
        json.dumps(['14" x 5" x 2" (Extension Bundle)', '12" x 8" x 4" (Wig Box)']),
        "medium", tiers(3.60, 2.40, 1.80, 1.45, 1.40, 1.40),
        json.dumps({"Style": "Magnetic flip-top or sliding drawer", "Ribbon": "Grosgrain or satin pull tab"}),
        json.dumps(["Accommodates 12\" to 30\" hair bundles", "Satin pull tab and magnetic lock", "Foil stamped brand logo"]),
        json.dumps([{"question": "Can I add a hair hanger bar?", "answer": "Yes, integrated wooden or plastic extension hangers can be included."}]),
        "SGC-Wig-Box-Dieline.pdf", 0, 0, 1
    ),
    # 27. Custom Lash Boxes
    (
        "custom-lash-boxes", "Custom Eyelash & Beauty Cartons", "Compact Magnetic False Lash Packaging",
        "custom-cosmetic-packaging", "Cosmetics & Skincare",
        "Miniature luxury packaging designed for faux mink lashes, glue, and applicators. Features custom curved plastic trays and sparkling holographic foil.",
        "Compact, durable, and eye-catching. Holds false eyelashes securely in their natural curved contour.",
        0.30, "/unit", 50,
        "/images/arka/CustomLotionBoxes-2_2.png",
        "/images/arka/custom-carton-boxes_1.webp",
        json.dumps(["/images/arka/CustomLotionBoxes-2_2.png"]),
        4.9, 360, "GLAMOUR", "8 business days",
        "SBS Cardstock or Mini Rigid Board",
        json.dumps(["Holographic Diamond Card", "Matte White", "Gloss Black"]),
        print_opts_single(),
        json.dumps(['4.5" x 2" x 0.75" (Single Pair)', '5" x 4" x 0.75" (Multi-Pack)']),
        "small", tiers(1.10, 0.65, 0.42, 0.34, 0.30, 0.30),
        json.dumps({"Tray": "Curved eyelash tray included", "Closure": "Magnetic flip or slide sleeve"}),
        json.dumps(["Includes curved lash tray", "Holographic foil accents", "Ultra-compact pocket size"]),
        json.dumps([{"question": "Does it include the clear lash tray?", "answer": "Yes, standard curved plastic trays are included with every box."}]),
        "SGC-Lash-Box-Dieline.pdf", 0, 0, 0
    ),
    # 28. Custom Candy & Confectionery Boxes
    (
        "custom-candy-boxes", "Custom Candy & Chocolate Boxes", "Gourmet Confectionery Gift Cartons",
        "custom-food-packaging", "Food & Beverage",
        "Food-safe luxury confectionery boxes for artisan truffles, chocolates, fudge, and candies. Features gold foil dividers and greaseproof protective pads.",
        "Deliver sweet perfection. High-end food board with gold or brown candy dividers and glassine barrier pads.",
        0.55, "/unit", 25,
        "/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png",
        "/images/arka/custom-carton-boxes_1.webp",
        json.dumps(["/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png"]),
        4.9, 210, "GOURMET", "10 business days",
        "FDA Food-Grade Paperboard with Grease Barrier",
        json.dumps(["Matte Soft-Touch White", "Natural Kraft", "Gold Mirrored Board"]),
        print_opts_single(),
        json.dumps(['6" x 4" x 1.5" (6-Piece)', '8" x 6" x 1.5" (12-Piece)', '10" x 8" x 1.5" (24-Piece)']),
        "small", tiers(1.85, 1.15, 0.80, 0.62, 0.55, 0.55),
        json.dumps({"Dividers": "Custom 6, 12, or 24 grid inserts", "Safety": "FDA Direct food contact certified"}),
        json.dumps(["Pre-cut candy cavity grids", "Food-safe greaseproof glassine pad", "Luxury foil stamped cover"]),
        json.dumps([{"question": "Are dividers included?", "answer": "Yes, matching food-safe dividers are included in each carton."}]),
        "SGC-Candy-Box-Dieline.pdf", 0, 0, 0
    ),
    # 29. Custom Cigar Boxes
    (
        "custom-cigar-boxes", "Custom Rigid Cigar & Tobacco Boxes", "Cedar-Lined Rigid Presentation Cartons",
        "custom-packing", "Specialty & Retail Boxes",
        "Luxury heavy-gauge rigid presentation boxes for cigars, premium pipes, and accessories. Features airtight friction seals, Spanish cedar veneer, and gold embossing.",
        "Unrivaled craftsmanship. Heavyweight 1400gsm rigid board with optional Spanish cedar interior aroma lining.",
        1.75, "/unit", 25,
        "/images/arka/Rectangle1472_1.png",
        "/images/arka/Rectangle_1472.png",
        json.dumps(["/images/arka/Rectangle1472_1.png"]),
        4.8, 140, "ARTISAN TOBACCO", "14 business days",
        "1400gsm Rigid Board with Spanish Cedar Liner",
        json.dumps(["Matte Burgundy Linen Paper", "Textured Black Leatherette", "Rich Walnut Grain Paper"]),
        print_opts_single(),
        json.dumps(['8" x 5" x 1.5" (5-Cigar)', '9" x 7" x 2" (10-Cigar)', '10" x 8" x 2.5" (25-Cigar)']),
        "medium", tiers(4.50, 3.10, 2.30, 1.85, 1.75, 1.75),
        json.dumps({"Core": "1400 GSM heavy rigid greyboard", "Lining": "Optional Spanish cedar veneer", "Seal": "Airtight friction shoulder"}),
        json.dumps(["Spanish cedar aroma lining available", "Deep embossed gold foil crest", "Airtight friction closure"]),
        json.dumps([{"question": "Does it maintain humidity?", "answer": "The friction-fit shoulder seal provides excellent humidity retention for boveda packs."}]),
        "SGC-Cigar-Box-Dieline.pdf", 0, 0, 0
    ),
    # 30. Recycled Bubble Mailers
    (
        "recycled-bubble-mailer", "100% Recycled Bubble Mailers", "Padded Post-Consumer Recycled Envelopes",
        "poly-mailers", "Poly & Bubble Mailers",
        "Cushioned shipping mailers lined with 3/16\" air bubbles made from 100% post-consumer recycled plastic. Impact-resistant and lightweight.",
        "Maximum impact protection for delicate items, cosmetics, electronics, and jewelry with zero added postal weight.",
        0.58, "/unit", 25,
        "/images/arka/custom-poly-mailers_1.webp",
        "/images/arka/arka_asset_62.webp",
        json.dumps(["/images/arka/custom-poly-mailers_1.webp"]),
        4.8, 380, "CUSHIONED", "8 business days",
        "100% Post-Consumer Recycled Poly & Bubble Lining",
        json.dumps(["Silver Grey Recycled", "Matte White Recycled"]),
        print_opts_single(),
        json.dumps(['6" x 10" (#0)', '8.5" x 12" (#2)', '10.5" x 16" (#5)']),
        "small", tiers(1.65, 1.05, 0.78, 0.64, 0.58, 0.58),
        json.dumps({"Cushion": '3/16" bubble lining', "PCR Content": "100% Post-Consumer Recycled", "Closure": "Permanent tamper-evident peel"}),
        json.dumps(["3/16\" protective bubble barrier", "Waterproof and tear-resistant", "100% Recycled materials"]),
        json.dumps([{"question": "Are these waterproof?", "answer": "Yes, seamless poly exterior ensures complete moisture protection."}]),
        "SGC-Bubble-Mailer-Dieline.pdf", 0, 0, 1
    ),
    # 31. Compostable Padded Bubble Mailers
    (
        "100-compostable-padded-bubble-mailer", "Compostable Padded Bubble Mailers", "Plant-Based Biodegradable Padded Envelopes",
        "eco-friendly", "100% Eco-Friendly",
        "Certified 100% compostable padded envelopes crafted with plant-based air bubbles and PBAT film. Cushions delicate items and decomposes completely in 180 days.",
        "The ultimate sustainable cushioned mailer. Certified OK Compost HOME with zero synthetic plastic residues.",
        0.88, "/unit", 25,
        "/images/arka/arka_asset_62.webp",
        "/images/arka/custom-poly-mailers_1.webp",
        json.dumps(["/images/arka/arka_asset_62.webp"]),
        4.9, 290, "COMPOSTABLE", "10 business days",
        "Cornstarch PLA + PBAT Biodegradable Bubble Lining",
        json.dumps(["Natural Matte Off-White", "Earth Brown"]),
        print_opts_single(),
        json.dumps(['6" x 9" Cushioned', '8.5" x 11" Cushioned', '10.5" x 15" Cushioned']),
        "medium", tiers(1.95, 1.40, 1.10, 0.95, 0.88, 0.88),
        json.dumps({"Certifications": "BPI Certified, OK Compost HOME", "Breakdown": "90-180 days in soil", "Bubble": "Plant biopolymer air bubbles"}),
        json.dumps(["Compostable inside and out", "Certified home compost safe", "Shock-absorbing cushion protection"]),
        json.dumps([{"question": "Can I print custom artwork?", "answer": "Yes, 1-2 color plant-based flexo printing is available."}]),
        "SGC-Compostable-Bubble.pdf", 0, 0, 1
    ),
    # 32. 100% Recycled Honeycomb Mailers
    (
        "100-recycled-honeycomb-mailer", "100% Recycled Honeycomb Mailers", "Plastic-Free Curbside Recyclable Padded Envelopes",
        "eco-friendly", "100% Eco-Friendly",
        "Padded paper mailers insulated with an internal kraft honeycomb lattice. 100% curbside recyclable right with ordinary paper recycling.",
        "Say goodbye to plastic bubble wrap. Thick kraft exterior with expanding honeycomb mesh provides superior drop protection.",
        0.75, "/unit", 25,
        "/images/arka/4ea0ec8f26a8c9c1d0017027fed0cbc6b9a7583b.png",
        "/images/arka/arka_asset_62.webp",
        json.dumps(["/images/arka/4ea0ec8f26a8c9c1d0017027fed0cbc6b9a7583b.png"]),
        4.9, 410, "100% PAPER", "10 business days",
        "Heavy Duty Kraft Paper with Honeycomb Padding",
        json.dumps(["Natural Kraft Brown", "Bleached White Paper"]),
        print_opts_single(),
        json.dumps(['6" x 10"', '8.5" x 12"', '10.5" x 15"']),
        "small", tiers(1.80, 1.20, 0.92, 0.80, 0.75, 0.75),
        json.dumps({"Recyclability": "100% Curbside Paper Bin", "Padding": "Expanding die-cut paper honeycomb", "Origin": "FSC Certified pulp"}),
        json.dumps(["Plastic-free cushioning", "Curbside recyclable with paper", "Puncture-resistant kraft exterior"]),
        json.dumps([{"question": "Does customer have to separate plastic?", "answer": "No! It is 100% paper and goes straight into curbside paper recycling."}]),
        "SGC-Honeycomb-Mailer.pdf", 0, 0, 1
    ),
    # 33. 100% Recycled Plastic Poly Mailers
    (
        "100-recycled-plastic-polymailer", "100% Recycled Plastic Poly Mailers", "Heavy-Duty Circular Post-Consumer Shipping Bags",
        "poly-mailers", "Poly & Bubble Mailers",
        "Manufactured exclusively from 100% post-consumer plastic waste diverted from oceans and landfills. Thick, durable, and weather-proof.",
        "Demonstrate commitment to the circular economy. 3.0 mil gauge thickness prevents tears on heavy textile shipments.",
        0.65, "/unit", 25,
        "/images/arka/custom-poly-mailers_1.webp",
        "/images/arka/7aef359f2076fea5466b6a864c694964bde89c7f.png",
        json.dumps(["/images/arka/custom-poly-mailers_1.webp"]),
        4.8, 310, "CIRCULAR", "10 business days",
        "100% Post-Consumer Recycled Polyethylene",
        json.dumps(["Opaque Grey 100% PCR", "Opaque White 100% PCR"]),
        print_opts_single(),
        json.dumps(['6" x 9"', '9" x 12"', '10" x 13"', '14" x 19"']),
        "medium", tiers(1.70, 1.15, 0.85, 0.72, 0.65, 0.65),
        json.dumps({"PCR Cert": "GRS (Global Recycled Standard) certified", "Thickness": "3.0 Mil heavy gauge"}),
        json.dumps(["100% Diverted ocean/landfill plastic", "Heavy 3.0 mil puncture resistance", "Dual return adhesive strip"]),
        json.dumps([{"question": "Does it have a recycled smell?", "answer": "No, our PCR resin is triple-washed and completely odorless."}]),
        "SGC-PCR-Poly-Mailer.pdf", 0, 0, 0
    ),
    # 34. 100% Recycled Paper Mailers
    (
        "100-recycled-paper-mailer", "100% Recycled Paper Mailers", "Expandable Gusseted Kraft Document & Apparel Envelopes",
        "eco-friendly", "100% Eco-Friendly",
        "Rigid yet expandable kraft paper mailers with side and bottom gussets. Perfect for books, catalogs, textiles, and flat goods.",
        "Clean, minimalist kraft aesthetic with peel-and-seal adhesive and quick tear-open pull tab.",
        0.48, "/unit", 25,
        "/images/arka/4ea0ec8f26a8c9c1d0017027fed0cbc6b9a7583b.png",
        "/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png",
        json.dumps(["/images/arka/4ea0ec8f26a8c9c1d0017027fed0cbc6b9a7583b.png"]),
        4.8, 230, "PLASTIC FREE", "8 business days",
        "120lb Heavyweight FSC® Certified Recycled Kraft",
        json.dumps(["Natural Kraft Brown", "White Kraft"]),
        print_opts_single(),
        json.dumps(['7" x 9" + 2" Gusset', '9.5" x 12.5" + 2" Gusset', '12" x 16" + 3" Gusset']),
        "small", tiers(1.40, 0.85, 0.62, 0.52, 0.48, 0.48),
        json.dumps({"Paper Weight": "120lb (180 GSM) heavy paper", "Gusset": 'Expands up to 3"', "Recyclability": "100% Paper bin"}),
        json.dumps(["Expanding side gussets", "Convenient tear-strip opener", "Plastic-free packaging"]),
        json.dumps([{"question": "Can it ship soft clothing?", "answer": "Yes, expanding gussets hold t-shirts, hoodies, and soft goods cleanly."}]),
        "SGC-Paper-Mailer.pdf", 0, 0, 0
    ),
    # 35. 100% Compostable Garment Bags
    (
        "100-compostable-garment-bag", "100% Compostable Garment Bags", "Transparent Plant-Based Apparel Display Bags",
        "eco-friendly", "100% Eco-Friendly",
        "Crystal-clear plant-based apparel bags with self-seal adhesive and air ventilation holes. Protects folded clothing from dust and moisture.",
        "Replaces conventional plastic poly bags in apparel manufacturing. Certified home compostable.",
        0.28, "/unit", 50,
        "/images/arka/arka_asset_62.webp",
        "/images/arka/custom-poly-mailers_1.webp",
        json.dumps(["/images/arka/arka_asset_62.webp"]),
        4.9, 340, "COMPOSTABLE", "8 business days",
        "Transparent Cornstarch PLA Polymer",
        json.dumps(["Clear Transparent Film"]),
        print_opts_single(),
        json.dumps(['9" x 12"', '11" x 14"', '12" x 16"', '14" x 18"']),
        "medium", tiers(0.95, 0.55, 0.38, 0.30, 0.28, 0.28),
        json.dumps({"Transparency": "High clarity clear view", "Safety": "Suffocation warning printed in 4 languages", "Certifications": "TUV OK Compost HOME"}),
        json.dumps(["Transparent clarity for clothing", "Self-seal adhesive flap", "Vented to prevent air entrapment"]),
        json.dumps([{"question": "Does it have a suffocation warning?", "answer": "Yes, standard legal safety warnings are pre-printed in plant-based ink."}]),
        "SGC-Garment-Bag.pdf", 0, 0, 0
    ),
    # 36. Blank Literature Mailers
    (
        "blank-literature-mailer", "Blank Literature Mailers", "Shallow Corrugated Document & Book Cartons",
        "unbranded", "Non-Branded Packaging",
        "Shallow depth corrugated mailers specifically designed for catalogs, art prints, documents, and apparel samples. Folds shut with tight corner protection.",
        "Low-profile depth ensures lightweight postage rates without sacrificing edge crush protection.",
        0.65, "/unit", 25,
        "/images/arka/4ea0ec8f26a8c9c1d0017027fed0cbc6b9a7583b.png",
        "/images/arka/7e1f37f23249967a832c72ae4946b5c6226e86ca.png",
        json.dumps(["/images/arka/4ea0ec8f26a8c9c1d0017027fed0cbc6b9a7583b.png"]),
        4.8, 190, "LOW PROFILE", "2-3 business days",
        "32 ECT White & Kraft Corrugated",
        json.dumps(["Oyster White Corrugated", "Natural Kraft"]),
        print_opts_single(),
        json.dumps(['9" x 6.5" x 1.5"', '11" x 8.5" x 2"', '12.5" x 9.5" x 2"', '15" x 11" x 2"']),
        "small", tiers(1.35, 0.95, 0.78, 0.68, 0.65, 0.65),
        json.dumps({"Depth": '1.5" to 2" shallow profile', "Board": "32 ECT E-Flute rigid", "Shipment": "Ships flat"}),
        json.dumps(["Low-profile shipping dimension", "Prevents paper and books from bending", "No tape required"]),
        json.dumps([{"question": "Will art prints stay flat?", "answer": "Yes, rigid corrugated walls prevent bending and corner creasing during postal transit."}]),
        "SGC-Literature-Mailer.pdf", 0, 1, 0
    )
]

cursor.executemany('''
  INSERT INTO products (
    slug, title, subtitle, category, category_name, description, long_description,
    starting_price, unit_label, min_quantity, image_url, hover_image_url, gallery_images_json,
    rating, reviews_count, badge, lead_time, material, material_options_json, print_options_json,
    sizes_json, size_category, volume_pricing_json, specs_json, features_json, faqs_json,
    dieline_filename, is_best_seller, is_unbranded, is_featured
  ) VALUES (
    ?, ?, ?, ?, ?, ?, ?,
    ?, ?, ?, ?, ?, ?,
    ?, ?, ?, ?, ?, ?, ?,
    ?, ?, ?, ?, ?, ?,
    ?, ?, ?, ?
  )
''', products)

print("Products seeded:", len(products))

# Seed verified reviews
reviews = [
    ("custom-mailer-boxes", "Sarah M.", 5, "Exceptional print quality and low minimums!", "We launched our new skincare line with SGC Printing Solutions. Being able to order only 50 boxes initially was a life-saver for cash flow. The print on the kraft inside and out is immaculate.", "Glow Ritual Skincare", "2 weeks ago", 1),
    ("custom-mailer-boxes", "David L.", 5, "Our customers literally rave about our unboxing.", "The custom mailers fit our apparel like a glove. The 3D tool made it so simple to design, and delivery was 3 days ahead of the quoted date.", "Threads & Co", "1 month ago", 1),
    ("custom-shipping-boxes", "Elena R.", 5, "Solid construction, zero damaged shipments.", "We ship heavy glass bottles and ceramics across the US. Zero crushed boxes so far. The brand colors match our hex codes accurately.", "Studio Terra Ceramics", "3 weeks ago", 1),
    ("custom-carton-boxes", "Dr. Michael Chen", 5, "Flawless folding cartons for our supplement line.", "The soft-touch coating feels incredible in your hand and the spot UV makes our logo pop under retail lighting. Highly recommended!", "NutriPure Lab", "2 weeks ago", 1),
    ("custom-poly-mailer", "Marcus K.", 5, "Eco-friendly and totally durable.", "Our customers care deeply about sustainability. Having 100% recycled poly mailers printed with our logo helped boost our brand credibility tremendously.", "EcoAthletics", "2 months ago", 1),
    ("custom-tissue-paper", "Chloe B.", 5, "The perfect finishing touch.", "The tissue paper feels luxurious and crisp. Doesn’t tear easily and the repeat logo pattern is razor sharp.", "Velvet Rose Boutique", "1 month ago", 1),
    ("custom-gift-boxes", "Julian Thorne", 5, "The magnetic click is pure satisfaction.", "Shipping these flat saved us hundreds in freight costs. When assembled, they feel like 1-piece solid luxury boxes. Our corporate clients were thrilled.", "Thorne & Cross Luxury Goods", "3 weeks ago", 1),
    ("100-compostable-polymailer", "Amara Patel", 5, "True compostable mailers with zero plastic smell.", "They feel silky smooth and our customers love sharing photos of them composting the packaging in their backyards. Amazing product!", "EarthFirst Apparel", "1 month ago", 1),
    ("custom-pizza-boxes", "Antonio Rossi", 5, "Piping hot delivery, crisp graphics.", "The grease-resistant coating prevents soggy bottoms and the steam vents keep the crust crunchy. Top quality.", "Rossi Artisanal Pizza", "2 weeks ago", 1),
    ("custom-cosmetic-boxes", "Valerie Duong", 5, "Prestige quality matching high-end department store cosmetics.", "The rose gold foil and matte finish make our foundation line look like a luxury French brand.", "Lumière Organics", "1 month ago", 1)
]

cursor.executemany('''
  INSERT INTO reviews (product_slug, author, rating, title, content, company_name, date, is_verified)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
''', reviews)

print("Reviews seeded:", len(reviews))

conn.commit()
conn.close()
print("Database successfully generated with full product & category catalog!")
