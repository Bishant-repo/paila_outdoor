import type { JournalPost, Product } from "@/types/store";

export const SEED_PRODUCTS: Omit<Product, "id" | "createdAt">[] = [
  {
    slug: "annapurna-ridge-trekking-boot",
    name: "Annapurna Ridge",
    subtitle: "High-Cut Himalayan Trekking Concept",
    category: "trekking-shoes",
    categoryLabel: "Trekking Shoes",
    priceNpr: 21500,
    compareAtPriceNpr: null,
    shortDescription:
      "Full-height olive nubuck trekking boot concept engineered for sustained Himalayan ascents, rocky descents, and unpredictable mountain weather.",
    description:
      "Conceived around the granite staircases and shifting elevations of the Annapurna massif, the Annapurna Ridge Concept balances structured ankle stability with an anatomical forefoot flex. A full-grain olive nubuck upper meets a textured charcoal rubber mudguard rand, brushed antique bronze speed-hooks, and a dual-density chassis over aggressive multi-directional lugs. Note: This is an original PAILA pre-production design concept; final manufacturing specifications and batch availability will be confirmed prior to fulfillment.",
    images: [
      {
        url: "/images/products/annapurna-ridge-trekking-boot-side.webp",
        alt: "PAILA Annapurna Ridge olive nubuck trekking boot studio side view",
        label: "Side Profile",
      },
      {
        url: "/images/products/annapurna-ridge-trekking-boot-angle.webp",
        alt: "PAILA Annapurna Ridge trekking boot three-quarter front angle",
        label: "3/4 Front",
      },
      {
        url: "/images/products/annapurna-ridge-trekking-boot-rear.webp",
        alt: "PAILA Annapurna Ridge trekking boot rear heel counter and rugged lug outsole",
        label: "Rear & Outsole",
      },
      {
        url: "/images/products/annapurna-ridge-trekking-boot-detail.webp",
        alt: "Macro detail of Annapurna Ridge brushed bronze eyelets, double stitching, and nubuck grain",
        label: "Craft Detail",
      },
      {
        url: "/images/campaign/annapurna-ridge-on-foot-himalaya.webp",
        alt: "Annapurna Ridge trekking boots worn on-foot on a mossy Himalayan ridge",
        label: "On-Foot Terrain",
      },
    ],
    colors: [
      { name: "Himalayan Olive", hex: "#625D44" },
      { name: "Deep Charcoal", hex: "#2E2E2C" },
    ],
    sizes: [38, 39, 40, 41, 42, 43, 44, 45],
    specs: {
      weight: "640 g (single boot, EU 42 target)",
      drop: "10 mm heel-to-toe",
      lugDepth: "5.5 mm directional braking lugs",
      upperMaterial: "2.0 mm weather-treated olive nubuck leather",
      lining: "Breathable waterproof membrane (planned)",
      midsole: "Dual-density polyurethane stability chassis",
      outsole: "High-traction mountain rubber lug compound",
      terrain: "Multi-day trekking, alpine stone trails, scree",
      waterProtection: "Gusseted tongue & weather-sealed rand",
    },
    highlights: [
      "Brushed antique bronze speed-hooks for rapid tension adjustment on steep climbs",
      "360° textured charcoal rubber rand shields against scree and wet stone abrasion",
      "Anatomically contoured ankle collar reduces pressure during loaded multi-day treks",
      "Deep heel-brake lug geometry designed for confident control on long descents",
    ],
    stockCount: 18,
    isFeatured: true,
    isBestSeller: true,
    isConcept: true,
    isVerifiedCatalog: false,
    popularityScore: 98,
  },
  {
    slug: "langtang-summit-alpine-boot",
    name: "Langtang Summit",
    subtitle: "Mid-Cut Slate Alpine Trekking Concept",
    category: "trekking-shoes",
    categoryLabel: "Trekking Shoes",
    priceNpr: 19800,
    compareAtPriceNpr: null,
    shortDescription:
      "Mid-cut charcoal suede and abrasion-resistant ripstop trekking boot designed for agile movement across high-altitude valleys and mixed trails.",
    description:
      "Inspired by the crisp elevation gains of Langtang Valley, the Langtang Summit Concept pairs slate charcoal waterproof suede with breathable ripstop Cordura side panels to cut bulk without compromising lateral hold. Subtle bronze-stitched seams, antique brass eyelets, and a reinforced toe cap deliver dependable composure from pine-forest switchbacks to alpine moraines. Clearly marked as a PAILA Concept Edition while final production materials undergo field verification.",
    images: [
      {
        url: "/images/products/langtang-summit-alpine-boot-side.webp",
        alt: "PAILA Langtang Summit charcoal suede and ripstop alpine boot side profile",
        label: "Side Profile",
      },
      {
        url: "/images/products/langtang-summit-alpine-boot-angle.webp",
        alt: "PAILA Langtang Summit alpine trekking boot three-quarter studio view",
        label: "3/4 Front",
      },
      {
        url: "/images/products/langtang-summit-alpine-boot-detail.webp",
        alt: "Close-up detail of Langtang Summit suede stitching, Cordura weave, and bronze hooks",
        label: "Material Detail",
      },
    ],
    colors: [
      { name: "Slate Charcoal", hex: "#43423F" },
      { name: "Alpine Moss", hex: "#38453B" },
    ],
    sizes: [38, 39, 40, 41, 42, 43, 44, 45],
    specs: {
      weight: "565 g (single boot, EU 42 target)",
      drop: "9 mm heel-to-toe",
      lugDepth: "5.0 mm multi-terrain lugs",
      upperMaterial: "Slate waterproof suede & matte Cordura ripstop",
      lining: "Moisture-wicking technical mesh + weather membrane",
      midsole: "Compression-molded EVA with torsional shank",
      outsole: "All-condition alpine rubber tread",
      terrain: "Technical trekking, ridge traverses, mixed rock",
      waterProtection: "DWR suede finish & gusseted tongue",
    },
    highlights: [
      "Hybrid suede and ripstop architecture lowers weight for faster ridge pace",
      "Burnt-bronze double stitching reinforces high-flex midfoot panels",
      "Locking heel stabilizer cradles the Achilles across uneven stone steps",
      "Protective rubber toe bumper defends against trail roots and loose rock",
    ],
    stockCount: 14,
    isFeatured: true,
    isBestSeller: true,
    isConcept: true,
    isVerifiedCatalog: false,
    popularityScore: 93,
  },
  {
    slug: "mustang-trail-hiking-shoe",
    name: "Mustang Trail Low",
    subtitle: "Lightweight Sandstone Fast-Hiking Concept",
    category: "hiking-shoes",
    categoryLabel: "Hiking Shoes",
    priceNpr: 15400,
    compareAtPriceNpr: null,
    shortDescription:
      "Breathable sandstone-tan suede and woven mesh hiking shoe built for dry plateau winds, valley ridges, and long day hikes.",
    description:
      "Drawn from the wind-carved sandstone canyons of Upper Mustang, the Mustang Trail Low Concept delivers responsive all-day cushioning in a breathable low-cut frame. Earthy sandstone suede overlays anchor the midfoot around airy technical mesh, finished with antique bronze lace eyelets, a matte charcoal toe bumper, and a sculpted EVA midsole that softens miles of packed earth and stone. Presented as a PAILA Concept Edition ahead of confirmed production inventory.",
    images: [
      {
        url: "/images/products/mustang-trail-hiking-shoe-side.webp",
        alt: "PAILA Mustang Trail Low sandstone suede and mesh hiking shoe side profile",
        label: "Side Profile",
      },
      {
        url: "/images/products/mustang-trail-hiking-shoe-angle.webp",
        alt: "PAILA Mustang Trail Low hiking shoe three-quarter studio view",
        label: "3/4 Front",
      },
      {
        url: "/images/products/mustang-trail-hiking-shoe-detail.webp",
        alt: "Close-up craftsmanship view of Mustang Trail suede panels, breathable mesh, and eyelets",
        label: "Material Detail",
      },
    ],
    colors: [
      { name: "Mustang Sandstone", hex: "#AE987C" },
      { name: "Warm Clay", hex: "#8B745B" },
    ],
    sizes: [37, 38, 39, 40, 41, 42, 43, 44],
    specs: {
      weight: "395 g (single shoe, EU 42 target)",
      drop: "8 mm heel-to-toe",
      lugDepth: "4.0 mm agile trail lugs",
      upperMaterial: "Sandstone split suede & high-flow woven mesh",
      lining: "Breathable quick-dry textile lining",
      midsole: "Sculpted high-rebound cushioned EVA",
      outsole: "High-abrasion trail traction rubber",
      terrain: "Day hikes, valley trails, dry plateau tracks",
      waterProtection: "Breathable dry-trail construction",
    },
    highlights: [
      "Open-weave technical mesh maximizes airflow in warmer Himalayan foothills",
      "Sculpted cream-sandstone EVA midsole cushions repetitive downhill impact",
      "Reinforced charcoal rubber toe cap protects against sudden trail rocks",
      "Rear webbing pull-loop allows effortless entry at trailhead camps",
    ],
    stockCount: 22,
    isFeatured: true,
    isBestSeller: true,
    isConcept: true,
    isVerifiedCatalog: false,
    popularityScore: 95,
  },
  {
    slug: "pokhara-crest-day-hiking-boot",
    name: "Pokhara Crest Mid",
    subtitle: "Forest Pine All-Terrain Hiking Concept",
    category: "hiking-shoes",
    categoryLabel: "Hiking Shoes",
    priceNpr: 17600,
    compareAtPriceNpr: null,
    shortDescription:
      "Deep forest-pine suede mid-cut hiker pairing plush ankle comfort with a speckled sand midsole for versatile hill-station trails.",
    description:
      "Named for the forested ridgelines encircling Pokhara Valley, the Pokhara Crest Mid Concept brings supple forest-pine suede together with a cushioned ripstop ankle collar and a warm speckled-sand midsole. Designed for hikers who move seamlessly from misty morning viewpoints to rain-washed stone staircases, it balances ankle reassurance with natural step-through flexibility. Clearly marked as a pre-production Concept Edition.",
    images: [
      {
        url: "/images/products/pokhara-crest-day-hiking-boot-side.webp",
        alt: "PAILA Pokhara Crest Mid forest green suede hiking boot side view",
        label: "Side Profile",
      },
      {
        url: "/images/products/pokhara-crest-day-hiking-boot-detail.webp",
        alt: "Close-up of Pokhara Crest Mid pine suede texture, bronze hooks, and padded collar",
        label: "Suede & Hardware",
      },
      {
        url: "/images/products/pokhara-crest-day-hiking-boot-sole.webp",
        alt: "Close-up of Pokhara Crest Mid speckled sand midsole and espresso lugged rubber sole",
        label: "Midsole & Lugs",
      },
    ],
    colors: [
      { name: "Forest Pine", hex: "#394A39" },
      { name: "Stone Olive", hex: "#5C5B47" },
    ],
    sizes: [37, 38, 39, 40, 41, 42, 43, 44],
    specs: {
      weight: "485 g (single boot, EU 42 target)",
      drop: "8 mm heel-to-toe",
      lugDepth: "4.5 mm all-terrain lugs",
      upperMaterial: "Himalayan forest-pine suede & padded ripstop collar",
      lining: "Soft breathable air-mesh lining",
      midsole: "Speckled dual-comfort EVA midsole",
      outsole: "Deep espresso rubber hiking outsole",
      terrain: "Forested hills, monsoon-damp stone steps, day hikes",
      waterProtection: "Water-repellent suede treatment",
    },
    highlights: [
      "Padded moss ripstop collar delivers immediate step-in comfort with minimal break-in",
      "Two antique bronze top hooks lock in heel stability on steep descents",
      "Speckled sand midsole absorbs shock across paved steps and dirt tracks alike",
      "Rich pine suede develops an authentic patina through every season on the trail",
    ],
    stockCount: 16,
    isFeatured: true,
    isBestSeller: false,
    isConcept: true,
    isVerifiedCatalog: false,
    popularityScore: 88,
  },
  {
    slug: "khumbu-approach-outdoor-shoe",
    name: "Khumbu Approach",
    subtitle: "Espresso Suede Technical Approach Concept",
    category: "outdoor-footwear",
    categoryLabel: "Outdoor Footwear",
    priceNpr: 16900,
    compareAtPriceNpr: null,
    shortDescription:
      "Lace-to-toe espresso suede approach shoe with extended climbing-zone rubber rand and ochre cord laces for technical rock and trail.",
    description:
      "Built in the spirit of alpine approaches through the Khumbu corridor, the Khumbu Approach Concept delivers precise forefoot control where footpaths turn to granite slabs. Its deep espresso suede upper features extended climbing-inspired lacing right toward the toe box, paired with an oversized charcoal rubber toe rand, ochre-gold braided laces, and a low-profile dual-density sole tuned for sensitivity and grip. Offered as a PAILA Concept Edition prior to factory confirmation.",
    images: [
      {
        url: "/images/products/khumbu-approach-outdoor-shoe-side.webp",
        alt: "PAILA Khumbu Approach dark espresso suede outdoor shoe side profile",
        label: "Side Profile",
      },
      {
        url: "/images/products/khumbu-approach-outdoor-shoe-angle.webp",
        alt: "PAILA Khumbu Approach technical outdoor shoe three-quarter angle",
        label: "3/4 Front",
      },
      {
        url: "/images/products/khumbu-approach-outdoor-shoe-detail.webp",
        alt: "Close-up of Khumbu Approach lace-to-toe eyelets, ochre cord laces, and espresso suede",
        label: "Lace-to-Toe Detail",
      },
    ],
    colors: [
      { name: "Dark Espresso", hex: "#433128" },
      { name: "Obsidian Slate", hex: "#2A2A2A" },
    ],
    sizes: [38, 39, 40, 41, 42, 43, 44, 45],
    specs: {
      weight: "430 g (single shoe, EU 42 target)",
      drop: "6 mm low-profile precision drop",
      lugDepth: "4.0 mm edging + traction lugs",
      upperMaterial: "1.8 mm weather-resistant espresso suede",
      lining: "Soft micro-suede collar & breathable forefoot",
      midsole: "Low-profile dual-density supportive EVA",
      outsole: "High-friction approach rubber with climbing toe zone",
      terrain: "Rocky scrambles, boulder approaches, technical trails",
      waterProtection: "Hydrophobic suede + protective rubber rand",
    },
    highlights: [
      "Lace-to-toe eyelet geometry lets you dial in exact forefoot volume",
      "Extended vulcanized rubber toe rand shields against sharp granite edges",
      "Low 6 mm profile improves ground feel on narrow rocky ledges",
      "Distinctive ochre-gold braided cord laces honor Himalayan mountain hues",
    ],
    stockCount: 12,
    isFeatured: false,
    isBestSeller: true,
    isConcept: true,
    isVerifiedCatalog: false,
    popularityScore: 91,
  },
  {
    slug: "kathmandu-heritage-lifestyle-shoe",
    name: "Kathmandu Heritage",
    subtitle: "Warm Ivory & Taupe Everyday Concept",
    category: "lifestyle-footwear",
    categoryLabel: "Everyday / Lifestyle",
    priceNpr: 13800,
    compareAtPriceNpr: null,
    shortDescription:
      "Architectural ivory and taupe suede everyday sneaker carrying outdoor comfort and grounded traction into city streets and travel.",
    description:
      "Designed for the journeys between mountain departures, the Kathmandu Heritage Concept distills PAILA's craft into an understated daily silhouette. Layered warm ivory suede, earthy taupe nubuck saddles, and breathable cream woven panels sit atop a sculpted cream midsole and a refined dark gum-charcoal outsole. Quietly versatile for flights, studio workdays, and weekend explorations alike. Clearly designated as a PAILA Concept Edition.",
    images: [
      {
        url: "/images/products/kathmandu-heritage-lifestyle-shoe-side.webp",
        alt: "PAILA Kathmandu Heritage ivory and taupe suede lifestyle sneaker side view",
        label: "Side Profile",
      },
      {
        url: "/images/products/kathmandu-heritage-lifestyle-shoe-detail.webp",
        alt: "Close-up of Kathmandu Heritage ivory suede, taupe nubuck, and fine stitching",
        label: "Suede & Weave",
      },
      {
        url: "/images/products/kathmandu-heritage-lifestyle-shoe-sole.webp",
        alt: "Close-up of Kathmandu Heritage sculpted cream midsole and gum-charcoal tread",
        label: "Sole Profile",
      },
    ],
    colors: [
      { name: "Travertine Ivory", hex: "#DDD5C7" },
      { name: "Earthy Taupe", hex: "#9E8D7B" },
    ],
    sizes: [36, 37, 38, 39, 40, 41, 42, 43, 44],
    specs: {
      weight: "340 g (single shoe, EU 42 target)",
      drop: "7 mm everyday comfort drop",
      lugDepth: "2.5 mm urban-to-path micro-lugs",
      upperMaterial: "Warm ivory suede, taupe nubuck & woven cream textile",
      lining: "Breathable soft cotton-blend & leather heel cup",
      midsole: "Lightweight dual-cushion sculpted EVA",
      outsole: "Low-profile dark gum-charcoal rubber outsole",
      terrain: "City streets, travel terminals, light park & heritage paths",
      waterProtection: "Stain-resistant brushed suede finish",
    },
    highlights: [
      "Tonal ivory and taupe palette echoes the stone warmth of PAILA's brand identity",
      "Padded full-grain leather heel collar prevents friction during full travel days",
      "Breathable woven midfoot panel keeps feet cool across changing climates",
      "Subtle micro-lugged gum outsole bridges cobblestones and light gravel effortlessly",
    ],
    stockCount: 25,
    isFeatured: true,
    isBestSeller: false,
    isConcept: true,
    isVerifiedCatalog: false,
    popularityScore: 89,
  },
];

export const SEED_JOURNAL_POSTS: Omit<JournalPost, "id">[] = [
  {
    slug: "how-to-choose-the-right-trekking-shoes-in-nepal",
    title: "How to Choose the Right Trekking Shoes in Nepal",
    excerpt:
      "From Annapurna's stone staircases to Langtang's alpine moraines, discover how terrain, pack weight, ankle height, and outsole geometry should guide your footwear choice.",
    category: "Trekking Guides",
    readingTime: "7 min read",
    publishedAt: "2026-11-18",
    author: "PAILA Editorial Desk",
    coverImage: "/images/campaign/himalayan-trekking-boot-hero.webp",
    coverAlt: "Trekker wearing olive nubuck trekking boots on a Himalayan granite ridge in Nepal",
    keywords: [
      "best trekking shoes in Nepal",
      "trekking shoes Nepal",
      "how to choose trekking shoes",
      "mountain trekking shoes",
    ],
    sections: [
      {
        heading: "Match Your Footwear to Nepal's Distinct Trail Surfaces",
        paragraphs: [
          "Trekking in Nepal rarely unfolds on a single surface. A classic route like Annapurna Base Camp or Mardi Himal can begin on warm, humid stone staircases, pass through root-laced rhododendron forests, and climb onto exposed rocky ridges where temperatures drop below freezing at dawn.",
          "Choosing the right trekking shoes in Nepal starts with honestly assessing where you will spend most of your hours on trail—not just the single highest point on your itinerary. Overly stiff mountaineering boots cause fatigue on days of paved village steps, while ultra-soft running shoes can leave your ankles exposed under a 10 kg pack on loose scree.",
        ],
      },
      {
        heading: "Cut Height: High-Cut, Mid-Cut, or Low-Cut?",
        paragraphs: [
          "Each collar height solves a distinct mechanical challenge on mountain terrain:",
        ],
        bullets: [
          "High-cut trekking boots: Best for multi-day routes above 3,500 m, heavier backpacks, and uneven rocky descents where ankle containment prevents rolls.",
          "Mid-cut hiking boots: The most versatile choice for tea-house treks like Poon Hill, Langtang Valley, and Pokhara ridge circuits—offering protective ankle framing with lighter stride turnover.",
          "Low-cut hiking and approach shoes: Ideal for fast-moving day hikers, dry trails in Mustang, and warm lower-valley approaches where ventilation and agility come first.",
        ],
      },
      {
        heading: "Sizing for Altitude Swelling and Long Descents",
        paragraphs: [
          "Feet naturally expand after four to six hours of continuous hiking—and even more noticeably at higher altitudes. Always try trekking footwear late in the afternoon while wearing the exact wool-blend trekking socks you plan to pack.",
          "When your heel is seated firmly against the back of the boot, you should still have roughly a thumb's width of room ahead of your longest toe. On steep Himalayan descents, that space prevents bruised toenails without allowing your heel to lift and blister.",
        ],
      },
      {
        heading: "Outsole Lugs, Mudguards, and Weather Protection",
        paragraphs: [
          "Look closely at the underside and perimeter of any trekking shoe. Deep, widely spaced 4.5–5.5 mm lugs shed wet clay and grip mossy stone far more reliably than shallow tread patterns. A wrapped rubber toe bumper and heel rand shield nubuck or suede uppers from repeated granite scuffs.",
          "Finally, weigh waterproofing against breathability. For autumn and spring high-altitude treks or monsoon transitions, a weather-sealed membrane and gusseted tongue keep cold moisture out; for warm, arid lower trails, breathable suede-and-mesh builds prevent overheating and moisture buildup from within.",
        ],
      },
    ],
  },
  {
    slug: "what-to-look-for-in-quality-hiking-shoes",
    title: "What to Look for in Quality Hiking Shoes",
    excerpt:
      "Beyond marketing buzzwords: an honest inspection of upper leather, stitching density, midsole stability, and outsole rubber that separates lasting footwear from short-lived pairs.",
    category: "Craft & Materials",
    readingTime: "6 min read",
    publishedAt: "2026-11-04",
    author: "PAILA Footwear Studio",
    coverImage: "/images/products/annapurna-ridge-trekking-boot-detail.webp",
    coverAlt: "Macro view of olive nubuck leather grain, double stitching, and brushed bronze boot eyelets",
    keywords: [
      "quality trekking shoes",
      "comfortable hiking shoes",
      "durable outdoor shoes",
      "hiking shoes Nepal",
    ],
    sections: [
      {
        heading: "Inspect the Upper: Nubuck, Suede, and Technical Weaves",
        paragraphs: [
          "A shoe's upper does more than define its silhouette—it manages abrasion, shapes to your foot over hundreds of kilometers, and protects against debris. Quality nubuck (sanded full-grain leather) offers exceptional tear resistance and molds gradually to the contours of your instep.",
          "Split suede paired with high-denier ripstop textile delivers lower weight and quicker breathability for agile day hikes. In either case, examine seam lines: clean double-needle stitching with consistent stitch density signals structural care where the forefoot bends thousands of times per hike.",
        ],
      },
      {
        heading: "Hardware and Lacing Geometry",
        paragraphs: [
          "Metal eyelets and upper speed-hooks should sit flush, with smooth interior backing that never presses into the ankle bone. Well-placed locking hooks at the ankle crease let you cinch the forefoot comfortably while keeping heel tension secure before a steep descent.",
        ],
      },
      {
        heading: "Midsole Structure: Cushioning Meets Torsional Control",
        paragraphs: [
          "True trail comfort is not about feeling like a soft pillow in a showroom—it is about how your arches feel at kilometer fifteen. Dual-density midsoles or integrated torsional shanks stop sharp rocks from bruising the sole of your foot while guiding a smooth heel-to-toe transition.",
        ],
        bullets: [
          "Press the forefoot flex zone: a quality hiking shoe bends cleanly at the ball of the foot, not collapsing through the middle arch.",
          "Check heel counter firmness: gentle thumb pressure at the back of the heel should meet confident structure that keeps your calcaneus centered.",
          "Verify outsole bonding: the join between rubber mudguard, midsole, and upper should be clean and uniform with no peeling edges.",
        ],
      },
    ],
  },
  {
    slug: "trekking-footwear-beginners-guide",
    title: "Trekking Footwear: A Beginner's Guide",
    excerpt:
      "Preparing for your first Himalayan trail? Learn how to break in new boots, pair the right socks, lace for ascents and descents, and avoid common first-trek mistakes.",
    category: "Trail Preparation",
    readingTime: "5 min read",
    publishedAt: "2026-10-21",
    author: "PAILA Editorial Desk",
    coverImage: "/images/products/mustang-trail-hiking-shoe-angle.webp",
    coverAlt: "PAILA Mustang Trail sandstone low-cut hiking shoe three-quarter studio photograph",
    keywords: [
      "trekking footwear",
      "best shoes for trekking in Nepal",
      "lightweight trekking footwear",
      "outdoor footwear for hiking trails",
    ],
    sections: [
      {
        heading: "Start Breaking In Three Weeks Before Departure",
        paragraphs: [
          "Even the most thoughtfully contoured trekking boot benefits from gradual adaptation before a multi-day journey. Begin by wearing your boots indoors for an hour at a time, then progress to neighborhood walks, staircases, and at least two half-day hills carrying a lightly loaded daypack.",
          "Pay attention to any early warm spots near the heel or little toe. Catching a slight lacing adjustment at home is effortless; discovering it two days into a mountain itinerary is avoidable.",
        ],
      },
      {
        heading: "Socks Matter Almost as Much as the Boot",
        paragraphs: [
          "Skip cotton athletic socks on mountain trails—cotton holds perspiration against the skin and accelerates friction blisters. Choose mid-weight merino wool or technical synthetic hiking socks with cushioned heels and smooth toe seams.",
        ],
      },
      {
        heading: "Two Simple Lacing Techniques Every Trekker Should Know",
        paragraphs: [
          "You can fine-tune fit on the trail in thirty seconds simply by adjusting your lacing:",
        ],
        bullets: [
          "Heel-lock (surgeon's knot) before long descents: wrap the laces around each other twice right at the ankle crease before hooking the upper speed-hooks. This anchors your heel and keeps toes off the front wall.",
          "Window lacing for high insteps: if you feel pressure over the top of your arch, run the laces straight up vertically on each side past the sensitive eyelet before resuming criss-cross lacing.",
        ],
      },
    ],
  },
  {
    slug: "how-to-maintain-your-outdoor-shoes",
    title: "How to Maintain Your Outdoor Shoes",
    excerpt:
      "Dust, monsoon mud, and high-altitude dryness shorten footwear life if left untreated. Follow this calm, five-step care ritual to keep leather and suede trail-ready for years.",
    category: "Care & Longevity",
    readingTime: "5 min read",
    publishedAt: "2026-10-08",
    author: "PAILA Footwear Studio",
    coverImage: "/images/products/khumbu-approach-outdoor-shoe-angle.webp",
    coverAlt: "PAILA Khumbu Approach espresso suede outdoor shoe resting on warm stone",
    keywords: [
      "durable outdoor shoes",
      "maintain outdoor shoes",
      "trekking shoe care",
      "outdoor footwear brand",
    ],
    sections: [
      {
        heading: "Why Post-Trail Care Extends Boot Life by Years",
        paragraphs: [
          "Fine Himalayan trail dust acts like microscopic sandpaper inside leather creases and stitched seams. Allowing wet mud to bake onto suede draws natural oils out of the hide, causing premature cracking along the flex point.",
          "A ten-minute care ritual after each trip preserves water resistance, keeps suede supple, and prevents midsole adhesives from degrading.",
        ],
      },
      {
        heading: "The Five-Step PAILA Care Ritual",
        paragraphs: [
          "Keep maintenance gentle and methodical—never machine-wash trekking shoes or place them beside a direct heater:",
        ],
        bullets: [
          "1. Remove laces and footbeds so trapped grit around the tongue gusset can be brushed away.",
          "2. Brush off dried mud and trail dust with a soft horsehair or nylon bristle brush, working gently along seams and lug channels.",
          "3. Rinse with lukewarm water only—avoid harsh household detergents that strip water-repellent coatings.",
          "4. Air-dry naturally at room temperature stuffed loosely with unprinted paper to hold shape and draw moisture from the lining.",
          "5. Recondition nubuck or apply a breathable water-repellent suede spray once dry, especially before monsoon or winter seasons.",
        ],
      },
      {
        heading: "Smart Storage Between Seasons",
        paragraphs: [
          "Store outdoor footwear in a cool, ventilated space away from damp basements or direct sunlight. Periodically wearing your boots on a short walk keeps polyurethane midsoles flexible and prevents hydrolysis during long months in storage.",
        ],
      },
    ],
  },
  {
    slug: "choosing-the-right-footwear-for-mountain-adventures",
    title: "Choosing the Right Footwear for Mountain Adventures",
    excerpt:
      "Every elevation asks something different of your stride. Explore how trekking boots, day hikers, approach shoes, and everyday outdoor footwear complement each other.",
    category: "Mountain Philosophy",
    readingTime: "6 min read",
    publishedAt: "2026-09-25",
    author: "PAILA Editorial Desk",
    coverImage: "/images/products/langtang-summit-alpine-boot-angle.webp",
    coverAlt: "PAILA Langtang Summit charcoal suede alpine trekking boot studio view",
    keywords: [
      "adventure footwear",
      "comfortable shoes for mountain hiking",
      "shoes for hiking and trekking",
      "outdoor shoes Nepal",
    ],
    sections: [
      {
        heading: "One Pair Rarely Fits Every Chapter of Exploration",
        paragraphs: [
          "The mountains reward preparation and honesty. A light, breathable trail hiker feels effortless over twelve kilometers of rolling forest around Shivapuri or Pokhara, yet under a full expedition pack above 4,000 meters you will immediately appreciate the torsional stability and ankle cradle of a structured trekking boot.",
          "Similarly, technical approach shoes shine when scrambling granite ridges and boulder fields, while a refined outdoor-inspired lifestyle sneaker carries that same grounded comfort through Kathmandu's heritage courtyards and transit days.",
        ],
      },
      {
        heading: "Questions to Ask Before Your Next Adventure",
        paragraphs: [
          "Before choosing your pair, walk through four practical variables:",
        ],
        bullets: [
          "Duration & Pack Load: Light daypacks under 6 kg pair naturally with low-cut or mid-cut hikers; multi-day packs benefit from structured high-cut support.",
          "Expected Weather: Check seasonal precipitation and overnight frost at your highest camp elevation.",
          "Rock vs. Earth Ratio: Steep granite and scree reward extended rubber toe rands and firmer midsoles.",
          "Recovery & Transition: Bringing a lightweight everyday shoe for evenings at tea houses or city transit lets your primary boots air out overnight.",
        ],
      },
      {
        heading: "Every Step Tells a Story",
        paragraphs: [
          "Good mountain footwear disappears beneath your stride, leaving your attention free for ridge light, conversation, and the rhythm of breath at altitude. Whether you are planning your first valley sunrise hike or a two-week Himalayan circuit, invest in fit first, construction second, and care always.",
        ],
      },
    ],
  },
];

export const SAMPLE_REVIEWS = [
  {
    id: "sample-1",
    name: "Aarav S.",
    location: "Kathmandu, Nepal",
    trail: "Annapurna Foothills Preview",
    productName: "Annapurna Ridge Concept",
    rating: 5,
    quote:
      "Sample feedback layout: The silhouette, brushed bronze eyelets, and olive nubuck finish strike an understated balance between Himalayan heritage and contemporary mountain design.",
    isSample: true,
  },
  {
    id: "sample-2",
    name: "Prakriti M.",
    location: "Pokhara, Nepal",
    trail: "Day Trail Concept Preview",
    productName: "Mustang Trail Low Concept",
    rating: 5,
    quote:
      "Sample feedback layout: Looking forward to testing this sandstone trail profile on dry ridge hikes—clean geometry, protective toe rand, and zero visual clutter.",
    isSample: true,
  },
  {
    id: "sample-3",
    name: "Sujan K.",
    location: "Lalitpur, Nepal",
    trail: "Everyday & Travel Preview",
    productName: "Kathmandu Heritage Concept",
    rating: 5,
    quote:
      "Sample feedback layout: A Nepalese footwear house carrying genuine editorial discipline and grounded mountain inspiration into everyday silhouettes.",
    isSample: true,
  },
];
