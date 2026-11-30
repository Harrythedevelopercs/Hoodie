#!/usr/bin/env python3
"""
Seed comprehensive packaging blog posts for SGC Printing Solutions into products.db
"""
import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), '../data/products.db')

def seed_posts():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # Create posts table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        excerpt TEXT NOT NULL,
        content TEXT NOT NULL,
        category TEXT NOT NULL,
        author TEXT DEFAULT 'SGC Packaging Team',
        author_role TEXT DEFAULT 'Structural Packaging Specialist',
        author_avatar TEXT DEFAULT '/images/sgc-logo.svg',
        cover_image TEXT NOT NULL,
        read_time TEXT DEFAULT '5 min read',
        published_at TEXT NOT NULL,
        is_featured INTEGER DEFAULT 0,
        tags_json TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    """)

    posts = [
        {
            "slug": "what-is-the-right-kind-of-packaging-for-me",
            "title": "What is the Right Kind of Packaging For Your Brand? (Mailer vs. Shipper vs. Folding Carton)",
            "excerpt": "A complete structural breakdown comparing custom mailer boxes, RSC shipping cartons, and lightweight folding cartons to help direct-to-consumer brands choose the perfect fit.",
            "category": "Packaging Design",
            "cover_image": "/images/products/mailer-boxes.png",
            "read_time": "6 min read",
            "published_at": "November 24, 2026",
            "is_featured": 1,
            "tags_json": '["Packaging Guide", "Mailer Boxes", "Shipping Boxes", "D2C"]',
            "content": """
<h2>Introduction: The First Physical Touchpoint</h2>
<p>In direct-to-consumer and retail commerce, your packaging is often the very first tactile experience a customer has with your brand. While your digital storefront, photography, and checkout flow establish initial expectations, the moment the package lands on the doorstep is when the real customer relationship is forged.</p>
<p>Choosing the incorrect box style doesn't just inflate dimensional shipping rates—it can also result in damaged goods, disappointed customers, and avoidable returns. Here is our comprehensive guide to selecting between Mailer Boxes, Shipping Boxes, and Folding Cartons.</p>

<h3>1. Custom Mailer Boxes (Roll-End Tuck Front)</h3>
<p>Custom mailer boxes are the gold standard for subscription commerce, cosmetics, apparel, jewelry, and high-end consumer goods. Engineered with interlocking dust flaps and roll-over side walls, they offer exceptional unboxing presentation without requiring packing tape to seal the interior.</p>
<ul>
  <li><strong>Best Suited For:</strong> Premium e-commerce orders, influencer unboxing kits, apparel, subscription clubs, and gifts weighing under 10 lbs.</li>
  <li><strong>Key Advantages:</strong> High visual appeal, dual-sided inside & outside print surfaces, self-locking structure, reusable by customers.</li>
  <li><strong>Board Options:</strong> E-Flute (1/16" thickness) for razor-sharp retail printing; B-Flute (1/8") for added structural rigidity.</li>
</ul>

<h3>2. Regular Slotted Shipping Cartons (RSC)</h3>
<p>When you are transporting heavy merchandise, fragile ceramics, hardware, or multi-item bulk orders, the traditional corrugated RSC shipping box is unbeatable. All four top and bottom flaps meet in the center, maximizing structural stacking strength and compression resistance.</p>
<ul>
  <li><strong>Best Suited For:</strong> Heavy parcels (10–50+ lbs), bulk wholesale distribution, courier pallet transit, and master warehouse packs.</li>
  <li><strong>Key Advantages:</strong> Maximum burst strength, cost-efficient per square inch of volume, superior compression strength during pallet stacking.</li>
  <li><strong>Board Options:</strong> Standard 32 ECT Single-Wall or heavy-duty 44 ECT Double-Wall corrugated boards.</li>
</ul>

<h3>3. Lightweight Folding Cartons (SBS Paperboard)</h3>
<p>Unlike corrugated fiberboard with an interior wavy fluting, folding cartons are crafted from solid bleached sulfate (SBS) or recycled paperboard. These are the sleek, elegant retail boxes you see on shelves in Sephora, Target, and boutique retail storefronts.</p>
<ul>
  <li><strong>Best Suited For:</strong> Primary retail packaging for skincare jars, dropper bottles, cosmetics, vitamins, supplements, and confectionery.</li>
  <li><strong>Key Advantages:</strong> Photographic print quality (up to 1200 DPI), luxury embellishments (spot UV, metallic foil stamping, embossing, soft-touch matte lamination).</li>
  <li><strong>Note:</strong> Folding cartons are designed for shelf display and primary product protection; they should be placed inside a mailer or shipping box for postal transit.</li>
</ul>

<div class="callout-box">
  <h4>SGC Structural Engineering Tip:</h4>
  <p>If your product is fragile or has irregular geometry, pair your custom mailer box with a custom die-cut corrugated or molded pulp insert. This eliminates shifting during transit and creates a tailored, luxury presentation.</p>
</div>
            """
        },
        {
            "slug": "packaging-101",
            "title": "Packaging 101: The Definitive Guide to Corrugated Fluting, Calipers & Box Strength",
            "excerpt": "Everything you need to know about E-Flute, B-Flute, Mullen burst test ratings, ECT values, and board rigidity before placing your first production run.",
            "category": "Material Guide",
            "cover_image": "/images/products/shipping-boxes.png",
            "read_time": "8 min read",
            "published_at": "November 20, 2026",
            "is_featured": 0,
            "tags_json": '["Material Guide", "ECT Ratings", "Fluting", "Corrugated"]',
            "content": """
<h2>Understanding the Architecture of Corrugated Board</h2>
<p>To the untrained eye, all cardboard boxes might look similar. However, the internal structural engineering of corrugated fiberboard determines whether your packaging can withstand 3-foot conveyor drop impacts or collapses under moisture and humidity.</p>

<h3>Flute Grades Explained: E-Flute vs. B-Flute vs. C-Flute</h3>
<p>Corrugated board consists of two flat linerboards sandwiching an arched corrugated inner medium (the "fluting"). The height and frequency of these arches define the flute profile:</p>

<table>
  <thead>
    <tr>
      <th>Flute Grade</th>
      <th>Thickness</th>
      <th>Flutes per Linear Foot</th>
      <th>Primary Use Case</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>E-Flute</strong></td>
      <td>~1/16 inch (1.6mm)</td>
      <td>90 ± 4</td>
      <td>Custom mailers, high-resolution graphic printing, cosmetic subscription boxes</td>
    </tr>
    <tr>
      <td><strong>B-Flute</strong></td>
      <td>~1/8 inch (3.2mm)</td>
      <td>47 ± 3</td>
      <td>Heavy mailers, canned food shippers, glassware protection, puncture resistance</td>
    </tr>
    <tr>
      <td><strong>C-Flute</strong></td>
      <td>~3/16 inch (4.8mm)</td>
      <td>39 ± 3</td>
      <td>Standard master shipping cases, furniture shippers, industrial transit</td>
    </tr>
  </tbody>
</table>

<h3>ECT (Edge Crush Test) vs. Mullen Burst Test</h3>
<p>When specifying corrugated packaging, you will encounter two primary strength metrics:</p>
<ol>
  <li><strong>Edge Crush Test (ECT):</strong> Measures the top-to-bottom compressive strength of the board edge in pounds per linear inch. A standard 32 ECT box can support approximately 65 lbs of stacked vertical weight.</li>
  <li><strong>Mullen Bursting Strength:</strong> Measures the force in pounds per square inch required to rupture or puncture the side wall of the carton. A 200# burst test carton is recommended for items with sharp corners or high puncture risks.</li>
</ol>

<div class="callout-box">
  <h4>Sustainability Note:</h4>
  <p>All corrugated board utilized at SGC Printing Solutions is 100% FSC® certified and contains a minimum of 70% post-consumer recycled fiber, bonded using non-toxic water-soluble starches.</p>
</div>
            """
        },
        {
            "slug": "rgb-vs-cmyk-colors",
            "title": "RGB vs. CMYK: What Every Brand Needs to Know Before Printing Custom Boxes",
            "excerpt": "Why screen colors look vibrant in RGB but shift in physical commercial printing, and how to convert your artwork to 300 DPI CMYK for color-accurate results.",
            "category": "Pre-Press & Artwork",
            "cover_image": "/images/products/folding-cartons.png",
            "read_time": "5 min read",
            "published_at": "November 16, 2026",
            "is_featured": 0,
            "tags_json": '["Pre-Press", "Color Management", "CMYK", "RGB"]',
            "content": """
<h2>Why Screen Colors Look Different Than Printed Boxes</h2>
<p>Have you ever spent hours perfecting an electric lime or vibrant hot magenta logo in Photoshop, only to receive physical printed samples that look muted, muddy, or shifted toward navy? The culprit is almost always the fundamental difference between light emission (RGB) and light reflection (CMYK).</p>

<h3>Additive RGB (Red, Green, Blue)</h3>
<p>Computer monitors, smartphones, and televisions generate color by emitting light directly into your eyes using pixels in Red, Green, and Blue. Because it is an additive color model, combining all three colors at maximum intensity produces pure white light. The RGB color space has a massive color gamut—it can reproduce ultra-saturated neons and fluorescent tones that physical inks simply cannot match.</p>

<h3>Subtractive CMYK (Cyan, Magenta, Yellow, Key/Black)</h3>
<p>Commercial printing presses do not emit light; they deposit physical microscopic ink dots on white or kraft paper. Ambient room light strikes the paper and reflects back to the viewer. Each layer of ink subtracts (absorbs) specific wavelengths of light. The CMYK gamut is smaller than RGB, meaning certain out-of-gamut electric colors cannot be reproduced with standard process inks.</p>

<h3>Best Pre-Press Practices for Packaging Artwork:</h3>
<ul>
  <li><strong>Always Set Document Color Mode to CMYK:</strong> In Adobe Illustrator or InDesign, go to <code>File > Document Color Mode > CMYK Color</code> before laying down artwork on your SGC dieline.</li>
  <li><strong>Avoid Rich Black on Small Body Text:</strong> Use 100% K (C:0, M:0, Y:0, K:100) for text below 14pt to prevent registration ghosting. For large background flood panels, use rich black (C:60, M:40, Y:40, K:100) for a deep, velvety finish.</li>
  <li><strong>Verify Vector Outlines:</strong> Always convert all text to outlines (<code>Type > Create Outlines</code>) so missing system fonts do not alter your typography on press.</li>
</ul>
            """
        },
        {
            "slug": "what-are-pms-colors",
            "title": "What Are Pantone (PMS) Colors and Why Do They Matter in Brand Packaging?",
            "excerpt": "How spot color inks eliminate batch-to-batch color shifts, protect brand identity, and ensure exact color matching across corrugated and paperboard substrates.",
            "category": "Pre-Press & Artwork",
            "cover_image": "/images/products/poly-mailers.png",
            "read_time": "6 min read",
            "published_at": "November 12, 2026",
            "is_featured": 0,
            "tags_json": '["Pantone", "PMS", "Brand Consistency", "Pre-Press"]',
            "content": """
<h2>The Formula for Uncompromising Brand Consistency</h2>
<p>When you look at iconic global brands like Tiffany & Co., Coca-Cola, or Hermès, their signature colors are instantly recognizable. They never look slightly orange on one shipment and slightly purple on the next. That level of precision is achieved through the Pantone Matching System (PMS).</p>

<h3>What is a Pantone Spot Color?</h3>
<p>In standard process printing (CMYK), your desired color is formed by printing four separate halftone screens on top of one another. Slight humidity changes, press speed variances, or plate wear can cause minute 2–5% color drift between runs.</p>
<p>In contrast, a Pantone Spot Color is pre-mixed using an exact chemical formula in the ink room prior to reaching the press. When that ink hits the paper, it is applied as a single, uniform flood coat of exact color.</p>

<h3>When Should Your Brand Use Pantone Colors?</h3>
<ul>
  <li><strong>Signature Brand Colors:</strong> If your brand identity relies on an exact proprietary hue that must match across your boxes, shopping bags, tissue paper, and stickers.</li>
  <li><strong>Metallic Inks:</strong> Metallic gold, silver, bronze, and copper cannot be reproduced in CMYK; they require specialized metallic pigment formulas from the Pantone Metallics guide.</li>
  <li><strong>High-Volume Consistency:</strong> For enterprise runs exceeding 10,000 units, spot colors ensure that boxes produced in California match boxes produced in New York perfectly.</li>
</ul>
            """
        },
        {
            "slug": "kraft-boxes-white-boxes-which-should-you-choose",
            "title": "Kraft vs. White Corrugated Boxes: Which Should You Choose for Your Brand?",
            "excerpt": "Comparing natural raw kraft and bleached white corrugate across print vibrancy, eco-sustainability perception, ink absorption, and unit costs.",
            "category": "Material Guide",
            "cover_image": "/images/arka/hero_bg.jpg",
            "read_time": "5 min read",
            "published_at": "November 08, 2026",
            "is_featured": 0,
            "tags_json": '["Kraft", "White Corrugated", "Eco-Friendly", "Design"]',
            "content": """
<h2>Natural Raw Kraft vs. Bleached Coated White</h2>
<p>One of the earliest decisions you will make when configuring custom mailers or shipping cartons is selecting the substrate color: natural earthy Kraft (Eco Brown) or crisp, bright White. Both offer distinct aesthetic and economic advantages.</p>

<h3>1. Natural Kraft Board</h3>
<p>Kraft paper is manufactured through the sulfate pulping process, retaining the natural unbleached wood fibers. This gives it a warm, tactile, organic appearance with slight raw fiber textures.</p>
<ul>
  <li><strong>Consumer Perception:</strong> Imparts an immediate "eco-conscious", earthy, artisanal feel. Ideal for organic foods, skincare, handmade goods, outdoor lifestyle apparel, and sustainable products.</li>
  <li><strong>Color Behavior:</strong> Because the paper is brown rather than white, inks absorb deeper into the fiber. Pastels and whites appear translucent unless backed with opaque white under-print. Black, deep navy, forest green, and rich burgundy print with striking contrast.</li>
  <li><strong>Cost Advantage:</strong> Typically 5% to 10% more economical than bleached white board.</li>
</ul>

<h3>2. Bleached White Corrugated</h3>
<p>White corrugated board features a clay-coated bleached outer liner that acts as a pure, neutral canvas for photographic artwork.</p>
<ul>
  <li><strong>Consumer Perception:</strong> Crisp, modern, medical-grade, and luxury. Popular for cosmetics, luxury retail, tech gadgets, and vibrant multi-color artwork.</li>
  <li><strong>Color Behavior:</strong> Colors pop with 100% fidelity. High contrast allows photographic gradients, delicate illustrations, and intricate logos to reproduce exactly as designed on screen.</li>
  <li><strong>Finishing Options:</strong> Supports high-gloss flood UV, soft-touch velvet laminations, and metallic foil stamping.</li>
</ul>
            """
        },
        {
            "slug": "how-to-package-skincare-products",
            "title": "How to Package Cosmetics & Skincare: Custom Boxes, Drop-Test Protection & Inserts",
            "excerpt": "Engineering high-end unboxing for dropper bottles, glass jars, and cosmetic tubes using custom die-cut inserts, velvet soft-touch coatings, and foil stamping.",
            "category": "Packaging Design",
            "cover_image": "/images/arka/Rectangle_1472.png",
            "read_time": "7 min read",
            "published_at": "November 04, 2026",
            "is_featured": 0,
            "tags_json": '["Cosmetics", "Skincare", "Custom Inserts", "Luxury"]',
            "content": """
<h2>Navigating the Fragility of Glass & Liquid Cosmetic Packaging</h2>
<p>Skincare and cosmetic packaging presents a unique dual challenge: the containers (glass serum droppers, heavy cosmetic cream jars, acrylic fragrance bottles) are inherently fragile and heavy, yet the unboxing experience must feel extraordinarily luxurious, tactile, and Instagram-worthy.</p>

<h3>1. Structural Cavity Inserts</h3>
<p>Placing loose glass bottles inside a box with loose packing peanuts damages brand prestige. High-end beauty brands use engineered cavity inserts that lock the product securely in the center of the carton:</p>
<ul>
  <li><strong>Custom Die-Cut Corrugated Inserts:</strong> 100% recyclable, economical, and can be printed with brand colors or unboxing instructions.</li>
  <li><strong>Molded Fiber & Pulp Trays:</strong> Eco-luxe, biodegradable, drop-test verified protection molded to the exact curvature of your bottle.</li>
  <li><strong>High-Density EVA Foam:</strong> Velvet-laminated precision waterjet cut foam for ultra-luxury perfume and high-ticket serums.</li>
</ul>

<h3>2. Sensory Embellishments: Soft-Touch & Foil</h3>
<p>Studies show that tactile sensations directly influence a consumer's willingness to perceive a cosmetic product as high-value. Applying a soft-touch velvet matte laminate creates a warm, suede-like hand feel that invites touch, while metallic gold or silver hot-foil stamping adds reflective prestige to your typography.</p>
            """
        },
        {
            "slug": "the-importance-of-post-purchase-branding",
            "title": "The Power of the Unboxing Experience: Post-Purchase Branding That Drives Repeat Orders",
            "excerpt": "Why 72% of consumers say packaging influences their purchasing decisions, and how inside-box flood printing and custom tissue paper turn first-time buyers into brand advocates.",
            "category": "E-Commerce Strategy",
            "cover_image": "/images/arka/brand-tissue-paper.png",
            "read_time": "6 min read",
            "published_at": "October 29, 2026",
            "is_featured": 0,
            "tags_json": '["Unboxing", "Customer Retention", "Branding", "E-Commerce"]',
            "content": """
<h2>Turning the Unboxing Moment into Free Organic Marketing</h2>
<p>In traditional brick-and-mortar retail, customers experience the lighting, music, and service of a boutique store. In e-commerce, the physical unboxing moment is your only physical encounter with the customer. When done exceptionally well, it converts casual shoppers into vocal brand evangelists who film and share unboxing videos on TikTok and Instagram.</p>

<h3>Key Elements of a Viral Unboxing Experience:</h3>
<ol>
  <li><strong>The Exterior Tease:</strong> A clean, branded exterior mailer that creates anticipation as soon as the customer retrieves it from their mailbox or porch.</li>
  <li><strong>The Inside Reveal:</strong> Utilizing inside-box flood printing (e.g. an unexpected deep navy pattern, greeting message, or personalized thank-you note on the inner lid).</li>
  <li><strong>The Tactile Layering:</strong> Custom printed 17gsm tissue paper sealed with an embossed custom roll sticker forces the customer to actively peel back a layer, prolonging the psychological reward of discovery.</li>
  <li><strong>Sustainable Pride:</strong> Prominently printing FSC® recycled logos and curbside recyclable instructions assures eco-conscious consumers that they purchased from an ethical brand.</li>
</ol>
            """
        },
        {
            "slug": "difference-between-vector-files-and-raster-files",
            "title": "Vector vs. Raster Files: How to Prep Flawless Artwork for Packaging Dielines",
            "excerpt": "Avoid blurry logos and pixelated fonts. Learn the critical differences between AI/EPS vectors and 300 DPI raster TIFFs on digital and flexographic presses.",
            "category": "Pre-Press & Artwork",
            "cover_image": "/images/arka/brand-sticker.png",
            "read_time": "5 min read",
            "published_at": "October 24, 2026",
            "is_featured": 0,
            "tags_json": '["Vector", "Raster", "Dielines", "Pre-Press"]',
            "content": """
<h2>Understanding Vector Lines vs. Pixel Grids</h2>
<p>One of the most common reasons packaging pre-press proofs are rejected during pre-flight inspection is the submission of low-resolution raster images instead of scalable vector paths. Here is why file format selection matters so critically when scaling artwork from a computer screen to a 24-inch shipping carton.</p>

<h3>Vector Graphics (AI, EPS, SVG, Vector PDF)</h3>
<p>Vector graphics are constructed using mathematical formulas representing points, lines, curves, and polygons. Because they are not bound to a fixed grid of pixels, you can scale a vector logo from a 0.5-inch barcode up to a 50-foot billboard with absolute razor-sharp clarity. Cut lines, fold scores, and typography on packaging dielines must always be vector.</p>

<h3>Raster Graphics (JPEG, PNG, PSD, TIFF)</h3>
<p>Raster images are composed of a fixed grid of color pixels. If you zoom in on a raster JPEG, the individual pixel squares become visible, resulting in jagged edges and blurriness. Raster images are suitable for complex photographic artwork, but they must be supplied at a minimum of 300 DPI (Dots Per Inch) at 100% physical print dimensions.</p>

<h3>Pre-Flight Checklist Before Submitting Dielines:</h3>
<ul>
  <li>Convert all fonts to outlines (Cmd+Shift+O in Illustrator).</li>
  <li>Embed all linked raster images at 300 DPI minimum resolution.</li>
  <li>Extend background artwork 1/8" (0.125 in) past the red bleed line.</li>
  <li>Keep all vital text at least 1/8" away from green crease / fold score lines.</li>
</ul>
            """
        }
    ]

    for p in posts:
        cursor.execute("""
        INSERT OR REPLACE INTO posts (
            slug, title, excerpt, content, category, author, author_role, author_avatar, cover_image, read_time, published_at, is_featured, tags_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            p["slug"],
            p["title"],
            p["excerpt"],
            p["content"],
            p["category"],
            "SGC Packaging Team",
            "Structural Packaging Specialist",
            "/images/sgc-logo.svg",
            p["cover_image"],
            p["read_time"],
            p["published_at"],
            p["is_featured"],
            p["tags_json"]
        ))

    conn.commit()
    cursor.execute("SELECT COUNT(*) FROM posts")
    count = cursor.fetchone()[0]
    print(f"Successfully seeded {count} packaging blog posts into products.db!")
    conn.close()

if __name__ == "__main__":
    seed_posts()
