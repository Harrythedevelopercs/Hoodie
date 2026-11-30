import json
import sqlite3
import os

categories = [
    {
        "id": "custom-boxes",
        "name": "Custom Boxes",
        "description": "Fully branded custom mailer and shipping boxes engineered for e-commerce, D2C, and retail.",
        "tagline": "Premium unboxing experiences with low 10-unit MOQs and vibrant full-color printing.",
        "hero_image": "/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png",
        "display_order": 1
    },
    {
        "id": "mailer-boxes",
        "name": "Mailer Boxes",
        "description": "Corrugated tab-lock mailers designed to withstand transit while elevating your unboxing moment.",
        "tagline": "The #1 packaging choice for subscription brands, cosmetics, apparel, and direct delivery.",
        "hero_image": "/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png",
        "display_order": 2
    },
    {
        "id": "shipping-boxes",
        "name": "Shipping Boxes",
        "description": "Heavy-duty corrugated shipping cartons built for bulk distribution, freight, and safe transport.",
        "tagline": "Engineered with 32 ECT to 44 ECT burst-resistant corrugated fluting for complete cargo protection.",
        "hero_image": "/images/arka/custom-boxes-shipper.png",
        "display_order": 3
    },
    {
        "id": "poly-mailers",
        "name": "Poly & Bubble Mailers",
        "description": "Flexible, lightweight, waterproof mailers crafted from recycled plastics and compostable resins.",
        "tagline": "Puncture-proof postal shipping bags with dual-seal adhesive strips for hassle-free returns.",
        "hero_image": "/images/arka/custom-poly-mailers_1.webp",
        "display_order": 4
    },
    {
        "id": "product-boxes",
        "name": "Product Boxes",
        "description": "Custom printed folding cartons and retail paperboard boxes that captivate customers on store shelves.",
        "tagline": "Crisp folding carton paperboard with soft-touch matte lamination, spot UV, and hot foil stamping.",
        "hero_image": "/images/arka/custom-carton-boxes_1.webp",
        "display_order": 5
    },
    {
        "id": "eco-friendly",
        "name": "100% Eco-Friendly",
        "description": "FSC® certified, plant-based, and commercially compostable packaging made with zero toxic inks.",
        "tagline": "Protect your products and the planet with circular materials that decompose naturally.",
        "hero_image": "/images/arka/arka_asset_62.webp",
        "display_order": 6
    },
    {
        "id": "unbranded",
        "name": "Non-Branded Packaging",
        "description": "Cost-effective plain stock kraft and white cartons ready for instant next-day fulfillment.",
        "tagline": "Wholesale pricing, standard commercial dimensions, and no design setup fees.",
        "hero_image": "/images/arka/4ea0ec8f26a8c9c1d0017027fed0cbc6b9a7583b.png",
        "display_order": 7
    },
    {
        "id": "custom-packing",
        "name": "Specialty & Retail Boxes",
        "description": "Engineered rigid luxury boxes, display containers, shoe cartons, and gift packaging.",
        "tagline": "Sophisticated magnetic-closure rigid boxes and custom foam inserts tailored to luxury merchandise.",
        "hero_image": "/images/arka/Rectangle_1472_1_3e4c4da3-02ec-4c9f-8bf6-acff76abf4ba.png",
        "display_order": 8
    },
    {
        "id": "accessories",
        "name": "Tape, Tissue & Stickers",
        "description": "Custom gummed paper tape, acid-free branded wrapping tissue, and roll stickers.",
        "tagline": "Complete your branded presentation down to the finest tactile details.",
        "hero_image": "/images/arka/brand-tissue-paper.png",
        "display_order": 9
    },
    {
        "id": "blank-boxes-and-poly-mailers",
        "name": "Blank Boxes & Mailers",
        "description": "Wholesale plain packaging for fulfillment centers and stock inventory.",
        "tagline": "Fast 2-day dispatch on stock corrugated shippers and poly bags.",
        "hero_image": "/images/arka/7e1f37f23249967a832c72ae4946b5c6226e86ca.png",
        "display_order": 10
    },
    {
        "id": "custom-accessories",
        "name": "Custom Accessories",
        "description": "Tissue wrap, packaging tape, and roll stickers to seal your unboxing experience.",
        "tagline": "High-adhesion tape, vibrant stickers, and pH-neutral wrapping paper.",
        "hero_image": "/images/arka/brand-sticker.png",
        "display_order": 11
    },
    {
        "id": "all",
        "name": "All Packaging",
        "description": "Our full collection of custom and unbranded packaging supplies.",
        "tagline": "Over 35 sustainable packaging options with low 10-unit MOQs.",
        "hero_image": "/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png",
        "display_order": 12
    },
    {
        "id": "boxes-by-sizes",
        "name": "Boxes by Sizes",
        "description": "Packaging organized by dimensions: Small (under 8\"), Medium (8\"-12\"), Large (12\"+).",
        "tagline": "Find the perfect volumetric fit for your parcel and save on dimensional weight fees.",
        "hero_image": "/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png",
        "display_order": 13
    },
    {
        "id": "custom-cosmetic-packaging",
        "name": "Cosmetics & Skincare",
        "description": "Prestige folding cartons, lotion boxes, perfume packaging, and serum cartons.",
        "tagline": "Spot UV, foil stamping, and soft-touch velvet lamination for beauty brands.",
        "hero_image": "/images/arka/CustomLotionBoxes-2_2.png",
        "display_order": 14
    },
    {
        "id": "custom-clothing-packaging",
        "name": "Clothing & Apparel",
        "description": "Poly mailers, apparel mailer boxes, shoe boxes, and garment bags for fashion labels.",
        "tagline": "Waterproof flexible mailers and sturdy presentation cartons for soft goods.",
        "hero_image": "/images/arka/custom-poly-mailers_1.webp",
        "display_order": 15
    },
    {
        "id": "custom-food-packaging",
        "name": "Food & Beverage",
        "description": "FDA-compliant direct and indirect food packaging, pizza boxes, and bakery cartons.",
        "tagline": "Grease-resistant liners, soy-based food-safe inks, and thermal insulation.",
        "hero_image": "/images/arka/CustomMugBoxes-3.png",
        "display_order": 16
    }
]

# We will read seed.js base and append products
print(f'Defined {len(categories)} categories.')
