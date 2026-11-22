export type Category =
  | "All"
  | "Hot & Cold"
  | "Flavoured Brews"
  | "Hot Chocolate"
  | "Brew Frappes"
  | "Brew Shakes"
  | "Refreshments";

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<Category, "All">;
  price: number;
  tag?: string;
  featured?: boolean;
  desc?: string;
}

export const WHATSAPP_NUMBER = "917264811818";

export const CATEGORIES: Category[] = [
  "All",
  "Hot & Cold",
  "Flavoured Brews",
  "Hot Chocolate",
  "Brew Frappes",
  "Brew Shakes",
  "Refreshments",
];

export const MENU_ITEMS: MenuItem[] = [
  // HOT & COLD
  { id: "hc-1", name: "Espresso", category: "Hot & Cold", price: 69, tag: "Classic", desc: "Rich single-origin Arabica shot pulled fresh." },
  { id: "hc-2", name: "Americano", category: "Hot & Cold", price: 69, desc: "Double espresso diluted with hot filtered water." },
  { id: "hc-3", name: "Cafe Latte", category: "Hot & Cold", price: 79, desc: "Velvety steamed milk poured over rich espresso." },
  { id: "hc-4", name: "Cappuccino", category: "Hot & Cold", price: 79, tag: "Bestseller", desc: "Equal parts espresso, steamed milk, and airy micro-foam." },
  { id: "hc-5", name: "Iced Americano", category: "Hot & Cold", price: 79, tag: "Bestseller", featured: true, desc: "Crisp double-shot espresso poured over crystal ice." },
  { id: "hc-6", name: "Iced Latte", category: "Hot & Cold", price: 99, desc: "Chilled milk layered with smooth signature espresso." },

  // FLAVOURED BREWS
  { id: "fb-1", name: "Brew Vanilla", category: "Flavoured Brews", price: 89, desc: "Madagascar vanilla notes folded into creamy espresso." },
  { id: "fb-2", name: "Brew Irish", category: "Flavoured Brews", price: 89, desc: "Smooth Irish cream aroma paired with roasted coffee." },
  { id: "fb-3", name: "Brew Hazelnut", category: "Flavoured Brews", price: 89, tag: "Popular", featured: true, desc: "Roasted hazelnut infusion balanced with bold Arabica." },
  { id: "fb-4", name: "Brew Tiramisu", category: "Flavoured Brews", price: 89, desc: "Mascarpone and cocoa hints inspired by classic tiramisu." },
  { id: "fb-5", name: "Brew Mocha", category: "Flavoured Brews", price: 99, desc: "Dark chocolate melted into fresh espresso and steamed milk." },

  // HOT CHOCOLATE
  { id: "choc-1", name: "Hot Chocolate", category: "Hot Chocolate", price: 99, desc: "Thick, comforting dark cocoa whisked to perfection." },
  { id: "choc-2", name: "Cinnamon Hot Chocolate", category: "Hot Chocolate", price: 119, desc: "Warm Ceylon cinnamon spiced into rich hot cocoa." },
  { id: "choc-3", name: "Nutella Hot Chocolate", category: "Hot Chocolate", price: 119, tag: "Must Try", featured: true, desc: "Generous hazelnut-chocolate spread melted into velvety milk." },
  { id: "choc-4", name: "Brownie Hot Chocolate", category: "Hot Chocolate", price: 119, desc: "Fudgy chocolate brownie richness in every warm sip." },

  // BREW FRAPPES
  { id: "fr-1", name: "Café Frappe", category: "Brew Frappes", price: 109, desc: "Classic cold-blended coffee froth with a creamy finish." },
  { id: "fr-2", name: "Caramel Frappe", category: "Brew Frappes", price: 129, desc: "Blended espresso swirled with golden caramel drizzle." },
  { id: "fr-3", name: "Cocoa Frappe", category: "Brew Frappes", price: 129, desc: "Chilled coffee blended with rich Dutch-processed cocoa." },
  { id: "fr-4", name: "American Bourbon Frappe", category: "Brew Frappes", price: 129, desc: "Bold roasted coffee notes with smoky vanilla-oak warmth." },
  { id: "fr-5", name: "Caribbean Frappe", category: "Brew Frappes", price: 129, desc: "Tropical coconut-chocolate twist on our signature cold coffee." },
  { id: "fr-6", name: "Cookie Crumble Frappe", category: "Brew Frappes", price: 149, desc: "Crunchy dark chocolate cookie bits blended into icy espresso." },
  { id: "fr-7", name: "Double Chocolate Frappe", category: "Brew Frappes", price: 149, desc: "Extra dark chocolate fudge blended with cold brew." },
  { id: "fr-8", name: "Java Chip Frappe", category: "Brew Frappes", price: 149, tag: "Bestseller", featured: true, desc: "Crunchy chocolate chips blended with espresso and topped with cream." },
  { id: "fr-9", name: "Brew Culture Frappe", category: "Brew Frappes", price: 159, tag: "Signature", featured: true, desc: "Our house-special loaded frappe topped with wafer & choco chips." },

  // BREW SHAKES
  { id: "sh-1", name: "Belgian Chocolate", category: "Brew Shakes", price: 109, tag: "Popular", desc: "Silky Belgian dark chocolate spun into a thick shake." },
  { id: "sh-2", name: "Chocolate Eclair", category: "Brew Shakes", price: 129, desc: "Caramel-toffee and milk chocolate nostalgia in a glass." },
  { id: "sh-3", name: "Back To School", category: "Brew Shakes", price: 129, desc: "Classic malted chocolate-cookie blend." },
  { id: "sh-4", name: "Shortbread Cookies", category: "Brew Shakes", price: 129, desc: "Buttery shortbread biscuit crumbs blended into vanilla cream." },
  { id: "sh-5", name: "Mandarin Chocolate", category: "Brew Shakes", price: 129, desc: "Zesty orange citrus paired with rich dark chocolate." },
  { id: "sh-6", name: "Strawberry Banana", category: "Brew Shakes", price: 129, desc: "Creamy ripe banana and sweet berry blend." },
  { id: "sh-7", name: "Lychee Lavender", category: "Brew Shakes", price: 129, desc: "Fragrant floral lavender balanced with sweet lychee." },
  { id: "sh-8", name: "Blueberry Cheesecake", category: "Brew Shakes", price: 129, tag: "Bestseller", featured: true, desc: "Cream cheese richness swirled with tangy blueberry compote." },
  { id: "sh-9", name: "Very Berry Shake", category: "Brew Shakes", price: 129, desc: "Mixed forest berries blended into chilled creamy milk." },
  { id: "sh-10", name: "Red Velvet", category: "Brew Shakes", price: 149, desc: "Velvety cocoa-cream shake topped with whipped cream." },
  { id: "sh-11", name: "Nutty Mocha", category: "Brew Shakes", price: 149, desc: "Roasted hazelnuts, espresso shot, and chocolate cream." },
  { id: "sh-12", name: "Choco Brownie", category: "Brew Shakes", price: 149, desc: "Chunks of fudgy brownie blended thick and topped with drizzle." },
  { id: "sh-13", name: "Strawberry Chocolate", category: "Brew Shakes", price: 179, desc: "Decadent chocolate ganache layered with fresh strawberry shake." },
  { id: "sh-14", name: "Salted Caramel Brownie", category: "Brew Shakes", price: 179, tag: "Indulgent", desc: "Warm salted caramel, fudgy brownie, and thick vanilla cream." },

  // REFRESHMENTS
  { id: "ref-1", name: "Lemon Ice Tea", category: "Refreshments", price: 89, desc: "Chilled brewed black tea with zesty fresh lemon." },
  { id: "ref-2", name: "Peach Ice Tea", category: "Refreshments", price: 89, tag: "Popular", desc: "Crisp iced tea infused with sweet orchard peach." },
  { id: "ref-3", name: "Guava Ice Tea", category: "Refreshments", price: 89, desc: "Pink guava refresher shaken with chilled tea." },
  { id: "ref-4", name: "Passion Fruit Ice Tea", category: "Refreshments", price: 89, desc: "Tangy tropical passion fruit over ice-cold tea." },
  { id: "ref-5", name: "Classic Mojito", category: "Refreshments", price: 99, desc: "Fresh crushed mint, lime wedges, and sparkling fizz." },
  { id: "ref-6", name: "Mint Mojito", category: "Refreshments", price: 99, desc: "Extra-cool garden mint muddled with lime and soda." },
  { id: "ref-7", name: "Green Apple Mojito", category: "Refreshments", price: 109, desc: "Crisp tart green apple cooler with mint and lime." },
  { id: "ref-8", name: "Blue Lagoon", category: "Refreshments", price: 109, desc: "Electric citrus curaçao refresher topped with sparkling fizz." },
  { id: "ref-9", name: "Strawberry Lemonade", category: "Refreshments", price: 109, desc: "Sweet crushed strawberries shaken with tangy lemonade." },
  { id: "ref-10", name: "Spice Green Mango", category: "Refreshments", price: 109, desc: "Tangy raw kairi cooler with a subtle chatpata kick." },
  { id: "ref-11", name: "Kaffir Lime", category: "Refreshments", price: 109, desc: "Aromatic Thai kaffir lime leaves muddled into sparkling soda." },
  { id: "ref-12", name: "Peppery Jamun", category: "Refreshments", price: 109, tag: "Desi Twist", desc: "Black jamun pulp balanced with crushed black pepper & lime." },
  { id: "ref-13", name: "BubbleGum Mojito", category: "Refreshments", price: 109, desc: "Playful sweet bubblegum cooler with fresh mint & fizz." },
];