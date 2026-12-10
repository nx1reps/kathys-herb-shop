export const SHOP_INFO = {
  name: "Kathy's Herb Shop",
  category: "Local Herb Shop & Botanical Apothecary",
  rating: "5.0★",
  reviewCount: 24,
  address: "438 State St, Mt Pleasant, UT 84647",
  shortAddress: "438 State St, Mt Pleasant, UT",
  county: "Sanpete County",
  phoneDisplay: "(435) 462-2532",
  phoneHref: "tel:4354622532",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=438+State+St,+Mt+Pleasant,+UT+84647",
  hoursSummary: "Open Mon–Fri 10am–6pm • Sat 10am–1pm",
  hours: [
    { day: "Monday – Friday", time: "10:00 AM – 6:00 PM", isClosed: false },
    { day: "Saturday", time: "10:00 AM – 1:00 PM", isClosed: false },
    { day: "Sunday", time: "Closed", isClosed: true },
  ],
} as const;

export const INQUIRY_CATEGORIES = [
  "Bulk Dried Herbs",
  "Rare / Hard-to-Find Botanicals",
  "Herbal Teas & Blends",
  "Poultice & Salve Ingredients",
  "Tinctures & Extracts",
  "General Guidance",
] as const;

export type InquiryCategory = (typeof INQUIRY_CATEGORIES)[number];

export interface BotanicalCategory {
  id: string;
  title: string;
  badge: string;
  shortDescription: string;
  inquiryCategory: InquiryCategory;
  examples: string[];
  drawerNote: string;
}

export const BOTANICAL_CATEGORIES: BotanicalCategory[] = [
  {
    id: "bulk-dried-herbs",
    title: "Bulk Dried Herbs & Roots",
    badge: "By the Ounce or Pound",
    shortDescription:
      "Buy by the ounce or pound—fresh, aromatic roots, leaves, barks, and flowers stored properly for potency.",
    inquiryCategory: "Bulk Dried Herbs",
    examples: [
      "Mullein Leaf",
      "Echinacea Root",
      "Dandelion Root",
      "Red Clover Blossoms",
      "Peppermint & Spearmint",
      "Burdock & Yellow Dock",
    ],
    drawerNote:
      "Every bulk jar is kept away from harsh light and heat to preserve natural aroma, color, and herbal potency. Buy just an ounce to try or stock up by the pound.",
  },
  {
    id: "rare-local-botanicals",
    title: "Hard-to-Find & Local Botanicals",
    badge: "Locally Sourced",
    shortDescription:
      "Specialty and uncommon herbs sourced locally that big-box health stores don't carry.",
    inquiryCategory: "Rare / Hard-to-Find Botanicals",
    examples: [
      "Locally Harvested Botanicals",
      "Traditional Western Roots",
      "Specialty Bark & Resin Cuts",
      "Uncommon Wildcrafted Leaves",
      "Seasonal Local Gatherings",
    ],
    drawerNote:
      "Customers drive from all across Sanpete County because Kathy stocks uncommon bulk herbs—including locally sourced botanicals—that you simply won't find at chain stores.",
  },
  {
    id: "poultice-topical",
    title: "Poultice & Topical Ingredients",
    badge: "Traditional Remedies",
    shortDescription:
      "Traditional herbs and clays for soothing poultices, compresses, salves, and skin care.",
    inquiryCategory: "Poultice & Salve Ingredients",
    examples: [
      "Comfrey Leaf & Root",
      "Plantain Leaf",
      "Calendula Flowers",
      "Slippery Elm Bark",
      "Bentonite & Healing Clays",
      "Yarrow & Arnica",
    ],
    drawerNote:
      "From overnight soothing poultices to homemade calendula salves, we carry the traditional dried herbs, powders, and clays families have trusted for generations.",
  },
  {
    id: "loose-leaf-teas",
    title: "Loose-Leaf Herbal Teas",
    badge: "Single Herbs & Blends",
    shortDescription:
      "Calming evening blends, seasonal respiratory teas, and single-herb infusions.",
    inquiryCategory: "Herbal Teas & Blends",
    examples: [
      "Chamomile & Lemon Balm",
      "Nettle & Oatstraw",
      "Elderberry & Rosehips",
      "Ginger & Hibiscus",
      "Fennel & Marshmallow Root",
    ],
    drawerNote:
      "Steep a single botanical or build your own custom tea jar at home. Loose-leaf herbs give you fuller flavor and fresher aromatics than boxed tea bags.",
  },
  {
    id: "tinctures-extracts",
    title: "Tinctures, Extracts & Oils",
    badge: "Ready for Daily Use",
    shortDescription:
      "Concentrated herbal extracts and carrier oils ready for daily wellness routines.",
    inquiryCategory: "Tinctures & Extracts",
    examples: [
      "Liquid Herbal Extracts",
      "Glycerites (Alcohol-Free)",
      "Cold-Pressed Carrier Oils",
      "Beeswax & Salve Bases",
      "Dropper Bottles & Supplies",
    ],
    drawerNote:
      "Looking for concentrated herbal support or clean carrier oils for infusing? We keep ready-to-use tinctures alongside raw ingredients for your own apothecary.",
  },
  {
    id: "friendly-guidance",
    title: "Friendly In-Store Guidance",
    badge: "Personal Help",
    shortDescription:
      "Personalized, welcoming help navigating a well-stocked shop without feeling overwhelmed.",
    inquiryCategory: "General Guidance",
    examples: [
      "Finding the Right Herb Cut",
      "Tea vs. Decoction Tips",
      "Poultice Preparation Basics",
      "Bulk Weight Recommendations",
      "Special Requests & Ordering",
    ],
    drawerNote:
      "Whether you're a seasoned herbalist or stepping into an apothecary for the very first time, Kathy takes the time to help you find exactly what you came for.",
  },
];

export const WHY_LOVE_ITEMS = [
  {
    title: "Rare & Locally Sourced Selection",
    description:
      "Customers find uncommon bulk herbs sourced locally alongside everyday apothecary essentials—saving a trip out of Sanpete Valley.",
  },
  {
    title: "Well-Stocked, Organized Shelves",
    description:
      "From roots and barks to teas, clays, and tinctures, everything you need is clearly labeled in one welcoming stop on State Street in Mt Pleasant.",
  },
  {
    title: "Genuine, Friendly Service",
    description:
      "Known across all 24 five-star Google reviews for warm small-town hospitality, patience, and real-world herbal know-how.",
  },
];

export const CUSTOMER_REVIEWS = [
  {
    quote:
      "Very well stocked and even a few not so common herbs in bulk sourced locally.",
    author: "Verified Google Reviewer",
    highlight: "Bulk & Locally Sourced",
  },
  {
    quote: "Very friendly and a good selection of products.",
    author: "Verified Google Reviewer",
    highlight: "Warm Hospitality",
  },
  {
    quote: "One night of the poultice and she could walk on it again.",
    author: "Verified Google Reviewer",
    highlight: "Time-Tested Remedies",
  },
];

export interface PreparationTab {
  id: string;
  label: string;
  subtitle: string;
  description: string;
  steps: string[];
  popularHerbs: string[];
}

export const PREPARATION_TABS: PreparationTab[] = [
  {
    id: "teas-infusions",
    label: "Herbal Teas & Infusions",
    subtitle: "Gentle steeping for leaves, flowers & aromatics",
    description:
      "Delicate aerial parts like chamomile, peppermint, lemon balm, and nettle release their best flavor and soothing properties when steeped covered in hot water.",
    steps: [
      "Use 1 to 2 teaspoons of dried leaf or flower per 8 oz cup of freshly boiled water.",
      "Cover your mug or teapot while steeping for 10–15 minutes so aromatic oils stay in the cup.",
      "For tougher roots and barks (like dandelion or burdock), simmer gently for 20 minutes as a decoction.",
    ],
    popularHerbs: ["Chamomile", "Mullein Leaf", "Nettle", "Peppermint", "Elderberry"],
  },
  {
    id: "poultices",
    label: "Traditional Poultices",
    subtitle: "Warm herbal compresses & soothing wraps",
    description:
      "A time-honored topical method using moistened herbs or herbal powders applied directly with a clean cloth to soothe tired muscles, joints, or skin.",
    steps: [
      "Finely chop or powder dried herbs such as comfrey leaf, plantain, or slippery elm.",
      "Mix with just enough warm water (or herbal tea) to form a thick, spreadable paste.",
      "Spread onto clean cotton gauze or flannel, apply to the area, and wrap gently to keep warm.",
    ],
    popularHerbs: ["Comfrey Leaf", "Plantain Leaf", "Slippery Elm", "Calendula", "Clay"],
  },
  {
    id: "culinary-pantry",
    label: "Bulk Culinary & Pantry",
    subtitle: "Fresh, aromatic seasonings & kitchen staples",
    description:
      "Buying culinary herbs and spices in bulk lets you keep your kitchen pantry stocked with vibrant, fragrant botanicals without paying grocery-store jar markups.",
    steps: [
      "Buy just the ounces you need so your pantry spices stay fresh and aromatic.",
      "Store bulk herbs in tightly sealed glass jars away from direct sunlight and stove heat.",
      "Crush whole dried leaves between your fingers right before cooking to wake up their oils.",
    ],
    popularHerbs: ["Rosemary", "Thyme", "Oregano", "Fennel Seed", "Ginger Root"],
  },
  {
    id: "salves-oils",
    label: "Salves & Infused Oils",
    subtitle: "Slow herbal oil infusions & homemade balms",
    description:
      "Infusing dried botanicals into quality carrier oils creates nourishing bases for homemade skin balves, lip balms, and soothing rubs.",
    steps: [
      "Use thoroughly dried herbs (like calendula or plantain) so no moisture enters your oil.",
      "Cover herbs completely with olive, jojoba, or sweet almond oil in a clean glass jar.",
      "Steep in a warm spot for 3–4 weeks (or gently warm in a double boiler), strain, and blend with beeswax.",
    ],
    popularHerbs: ["Calendula Blossoms", "Comfrey", "Lavender", "Yarrow", "Beeswax"],
  },
];

export const FAQ_ITEMS = [
  {
    question: "Can I buy herbs in bulk by weight?",
    answer:
      "Yes! We carry a wide selection of common and hard-to-find bulk dried herbs, roots, barks, and flowers that you can purchase by the ounce or by the pound.",
  },
  {
    question: "Do you carry locally sourced herbs?",
    answer:
      "Yes, we stock locally sourced botanicals alongside our full apothecary selection—something our Sanpete County customers love and mention in our reviews.",
  },
  {
    question: "Can I call ahead to check if a specific herb is in stock?",
    answer:
      "Yes! Call (435) 462-2532 during shop hours or use the stock request form above, and Kathy will gladly check the shelves for you.",
  },
  {
    question: "Where are you located in Mt Pleasant?",
    answer:
      "We're right on State Street at 438 State St, Mt Pleasant, UT 84647, open Monday–Friday 10:00 AM – 6:00 PM and Saturday 10:00 AM – 1:00 PM (closed Sunday).",
  },
];
