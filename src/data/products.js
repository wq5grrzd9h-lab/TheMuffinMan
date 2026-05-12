// Gradient palette — grayscale for strict B&W doodle aesthetic
export const CARD_GRADIENTS = [
  'linear-gradient(145deg, #D8D8D8 0%, #A8A8A8 100%)', // 0 light to mid gray
  'linear-gradient(145deg, #1A1A1A 0%, #3A3A3A 100%)', // 1 near black
  'linear-gradient(145deg, #E8E8E8 0%, #C0C0C0 100%)', // 2 very light gray
  'linear-gradient(145deg, #555555 0%, #888888 100%)', // 3 mid gray
  'linear-gradient(145deg, #888888 0%, #AAAAAA 100%)', // 4 warm mid
  'linear-gradient(145deg, #AAAAAA 0%, #2A2A2A 100%)', // 5 light to dark
  'linear-gradient(145deg, #3A3A3A 0%, #888888 100%)', // 6 dark to mid
  'linear-gradient(145deg, #555555 0%, #D8D8D8 100%)', // 7 mid to light
]

export const CATEGORIES = ['All', 'Classic', 'Seasonal', 'Gluten-Free', 'Vegan']

export const products = [
  // ── Classic ────────────────────────────────────────────────────────────────
  {
    id: 1,
    name: 'Classic Blueberry',
    category: 'Classic',
    price: 4.50,
    description: 'Wild blueberries, Meyer lemon zest, crème fraîche, vanilla crumb topping.',
    badge: 'Bestseller',
    emoji: '🫐',
    colorIndex: 0,
  },
  {
    id: 2,
    name: 'Double Chocolate',
    category: 'Classic',
    price: 5.00,
    description: 'Valrhona cocoa, dark chocolate chips, a finish of Maldon sea salt.',
    badge: 'Bestseller',
    emoji: '🍫',
    colorIndex: 1,
  },
  {
    id: 3,
    name: 'Brown Butter Banana',
    category: 'Classic',
    price: 4.75,
    description: 'Caramelized banana, toasted walnuts, wildflower honey glaze.',
    badge: null,
    emoji: '🍌',
    colorIndex: 2,
  },
  {
    id: 4,
    name: 'Cranberry Orange',
    category: 'Classic',
    price: 4.50,
    description: 'Tart dried cranberry, Valencia orange zest, almond flour blend.',
    badge: null,
    emoji: '🍊',
    colorIndex: 3,
  },
  {
    id: 5,
    name: 'Cardamom Coffee Cake',
    category: 'Classic',
    price: 5.25,
    description: 'Brown sugar streusel, green cardamom, featherlight crumb.',
    badge: null,
    emoji: '☕',
    colorIndex: 4,
  },
  {
    id: 6,
    name: 'Lemon Poppyseed',
    category: 'Classic',
    price: 4.50,
    description: 'Meyer lemon curd swirl, toasted poppy seeds, bright citrus glaze.',
    badge: null,
    emoji: '🍋',
    colorIndex: 6,
  },

  // ── Seasonal ───────────────────────────────────────────────────────────────
  {
    id: 7,
    name: 'Peach & Cardamom',
    category: 'Seasonal',
    price: 5.50,
    description: 'Local stone fruit preserve, green cardamom, honey oat streusel.',
    badge: 'New',
    emoji: '🍑',
    colorIndex: 5,
  },
  {
    id: 8,
    name: 'Blood Orange & Thyme',
    category: 'Seasonal',
    price: 5.25,
    description: 'Winter citrus, fresh garden thyme, olive oil–enriched crumb.',
    badge: 'New',
    emoji: '🌿',
    colorIndex: 7,
  },
  {
    id: 9,
    name: 'Apple Brown Sugar',
    category: 'Seasonal',
    price: 5.00,
    description: 'Tart apple chunks, dark brown sugar, cinnamon, buttery streusel.',
    badge: null,
    emoji: '🍎',
    colorIndex: 2,
  },
  {
    id: 10,
    name: 'Pumpkin Pepita',
    category: 'Seasonal',
    price: 5.00,
    description: 'Heirloom pumpkin purée, warming spices, toasted pepita crunch.',
    badge: null,
    emoji: '🎃',
    colorIndex: 0,
  },

  // ── Gluten-Free ────────────────────────────────────────────────────────────
  {
    id: 11,
    name: 'Almond Blueberry',
    category: 'Gluten-Free',
    price: 5.50,
    description: 'Wild blueberries, blanched almond flour, lemon — naturally GF.',
    badge: null,
    emoji: '🫐',
    colorIndex: 4,
  },
  {
    id: 12,
    name: 'Chocolate Hazelnut',
    category: 'Gluten-Free',
    price: 5.75,
    description: '70% dark cocoa, toasted hazelnut, GF oat crumble topping.',
    badge: 'Bestseller',
    emoji: '🌰',
    colorIndex: 1,
  },
  {
    id: 13,
    name: 'Maple Pecan',
    category: 'Gluten-Free',
    price: 5.75,
    description: 'Pure grade-A maple syrup, toasted pecan halves, GF oat flour.',
    badge: null,
    emoji: '🍁',
    colorIndex: 6,
  },

  // ── Vegan ──────────────────────────────────────────────────────────────────
  {
    id: 14,
    name: 'Oat & Dark Chocolate',
    category: 'Vegan',
    price: 5.25,
    description: 'Rolled oats, vegan dark chips, coconut sugar, oat milk base.',
    badge: null,
    emoji: '🌱',
    colorIndex: 3,
  },
  {
    id: 15,
    name: 'Banana Oat',
    category: 'Vegan',
    price: 5.00,
    description: 'Ripe banana, oat milk, raw walnuts, unrefined cane sugar.',
    badge: null,
    emoji: '🍌',
    colorIndex: 5,
  },
  {
    id: 16,
    name: 'Matcha & Coconut',
    category: 'Vegan',
    price: 5.75,
    description: 'Ceremonial-grade matcha, toasted coconut, oat milk glaze.',
    badge: 'New',
    emoji: '🍵',
    colorIndex: 7,
  },
]
