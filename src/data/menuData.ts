import { MenuItem, SpecialItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // Breakfast
  {
    id: 'b1',
    name: 'Smashed Avocado on Artisan Sourdough',
    description: 'Freshly smashed Haas avocado on thick toasted York sourdough, topped with poached free-range eggs, chili flakes, microgreens & lemon oil.',
    price: '£10.50',
    category: 'breakfast',
    tags: ['Popular', 'V', 'Takeaway'],
    image: '/src/assets/images/avocado_toast_sourdough_1785772274517.jpg'
  },
  {
    id: 'b2',
    name: 'No. 12 Full English Breakfast',
    description: 'Yorkshire pork sausage, dry-cured bacon, two poached or fried eggs, grilled portobello mushroom, roast tomatoes, baked beans & buttered sourdough toast.',
    price: '£12.95',
    category: 'breakfast',
    tags: ['Popular', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b3',
    name: 'Vegetarian & Halloumi Garden Breakfast',
    description: 'Pan-fried halloumi, avocado, wilted spinach, roast vine tomatoes, poached eggs, field mushrooms & seeded toast.',
    price: '£11.95',
    category: 'breakfast',
    tags: ['V', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b4',
    name: 'Smoked Salmon & Scrambled Eggs',
    description: 'Scottish oak-smoked salmon, creamy soft scrambled eggs, fresh chives, capers & toasted sourdough with salted butter.',
    price: '£11.50',
    category: 'breakfast',
    tags: ['Takeaway'],
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b5',
    name: 'Bacon & Maple Syrup Pancake Stack',
    description: 'Fluffy buttermilk pancake stack loaded with crispy smoked bacon and pure Canadian maple syrup drizzled hot.',
    price: '£9.95',
    category: 'breakfast',
    tags: ['Popular', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800'
  },

  // Brunch
  {
    id: 'br1',
    name: 'Eggs Benedict Royale',
    description: 'Toasted English muffin, oak-smoked salmon or York cured ham, two soft poached eggs & silky house-made hollandaise sauce.',
    price: '£11.25',
    category: 'brunch',
    tags: ['Popular', 'Chef Special', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'br2',
    name: 'Truffled Wild Mushroom Toastie',
    description: 'Sautéd portobello & chestnut mushrooms in white wine, thyme & truffle cream cheese inside garlic-buttered sourdough.',
    price: '£9.95',
    category: 'brunch',
    tags: ['V', 'Chef Special', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'br3',
    name: 'Sweet Corn & Courgette Fritters',
    description: 'Crispy sweet corn fritters served with poached eggs, smashed avocado, chilli jam & lime coriander creme fraiche.',
    price: '£11.50',
    category: 'brunch',
    tags: ['V', 'GF', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800'
  },

  // Sandwiches
  {
    id: 's1',
    name: 'Roast Ham & 18-Month Aged Cheddar Melt',
    description: 'Yorkshire honey roast ham, mature cheddar, caramelized onion chutney & mustard glaze on sourdough toastie.',
    price: '£8.95',
    category: 'sandwiches',
    tags: ['Popular', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's2',
    name: 'Goat Cheese, Fig Jam & Roasted Walnut Toastie',
    description: 'Creamy French goat cheese, rich fig relish, baby spinach & toasted walnuts pressed till golden crisp.',
    price: '£8.75',
    category: 'sandwiches',
    tags: ['V', 'Chef Special', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's3',
    name: 'Harissa Chicken & Avocado Ciabatta',
    description: 'Warm spicy harissa chicken breast, smashed avocado, garlic aioli & rocket inside freshly baked olive ciabatta.',
    price: '£9.25',
    category: 'sandwiches',
    tags: ['Popular', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800'
  },

  // Daily Salad Box
  {
    id: 'sl1',
    name: 'No. 12 Daily Signature Salad Box',
    description: 'Our famous daily-changing counter salad trio: Roasted butternut squash with feta & za’atar, Mediterranean pearl couscous, and pesto pasta with sun-dried tomatoes.',
    price: '£9.50',
    category: 'salad',
    tags: ['Popular', 'V', 'Chef Special', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sl2',
    name: 'Protein Green Power Bowl',
    description: 'Organic quinoa, steamed edamame, cucumber, avocado, pumpkin seeds, tahini dressing & grilled halloumi or chicken.',
    price: '£10.25',
    category: 'salad',
    tags: ['V', 'GF', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800'
  },

  // Homemade Cakes
  {
    id: 'c1',
    name: 'Homemade Victoria Sponge',
    description: 'Classic double-layer vanilla sponge baked fresh daily, filled with raspberry jam and fresh vanilla bean buttercream.',
    price: '£4.25',
    category: 'cakes',
    tags: ['Popular', 'V', 'Takeaway'],
    image: '/src/assets/images/homemade_cakes_display_1785772292203.jpg'
  },
  {
    id: 'c2',
    name: 'Fudgy Dark Chocolate & Sea Salt Brownie',
    description: 'Rich, gooey 70% Belgian chocolate brownie sprinkled with Maldon sea salt flakes. Gluten-free perfection.',
    price: '£3.95',
    category: 'cakes',
    tags: ['Popular', 'V', 'GF', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c3',
    name: 'Zesty Lemon Drizzle Loaf',
    description: 'Moist citrus sponge soaked in fresh lemon syrup and finished with a crunchy lemon sugar crust.',
    price: '£3.85',
    category: 'cakes',
    tags: ['V', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c4',
    name: 'Warm Cinnamon & Pecan Bun',
    description: 'Soft glazed yeast dough rolled with Ceylon cinnamon, dark brown sugar, and toasted crunchy pecans.',
    price: '£3.95',
    category: 'cakes',
    tags: ['V', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c5',
    name: 'Vegan Raspberry & Pistachio Tart',
    description: 'Crisp oat crust filled with rich pistachio cream and fresh organic raspberries. 100% plant-based.',
    price: '£4.50',
    category: 'cakes',
    tags: ['VG', 'GF', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&q=80&w=800'
  },

  // Coffee & Drinks
  {
    id: 'cof1',
    name: 'Flat White (Specialty Single-Origin)',
    description: 'Double ristretto shot of ethically sourced Ethiopian single-origin roast with velvety micro-foamed milk.',
    price: '£3.60',
    category: 'coffee',
    tags: ['Popular', 'Takeaway'],
    image: '/src/assets/images/hero_cafe_pour_1785772086674.jpg'
  },
  {
    id: 'cof2',
    name: 'Iced Vanilla Oat Milk Latte',
    description: 'Cold brew espresso over ice cubes, Madagascar vanilla bean syrup & creamy oat milk.',
    price: '£4.20',
    category: 'coffee',
    tags: ['Popular', 'VG', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cof3',
    name: 'Dirty Spiced Chai Latte',
    description: 'Aromatic spiced chai blend steamed with milk and layered with a fresh shot of espresso.',
    price: '£4.10',
    category: 'coffee',
    tags: ['Popular', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cof4',
    name: '70% Dark Hot Chocolate with Toasted Marshmallow',
    description: 'Melted Belgian chocolate topped with whipped cream, cocoa dust, and giant blowtorched marshmallow.',
    price: '£4.25',
    category: 'coffee',
    tags: ['Popular', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cof5',
    name: 'Yorkshire Loose Leaf Brewed Tea',
    description: 'Served in a cozy teapot: English Breakfast, Earl Grey Lavender, Peppermint, or Camomile Blossom.',
    price: '£3.10',
    category: 'coffee',
    tags: ['V', 'Takeaway'],
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800'
  },

  // Dog Menu
  {
    id: 'dog1',
    name: 'No. 12 Signature Pupcup',
    description: 'Whipped coconut cream topped with a crunchy peanut butter biscuit dog treat. Compliments of the house with any coffee!',
    price: '£1.50',
    category: 'dog-menu',
    tags: ['Popular', 'Chef Special'],
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'dog2',
    name: 'Artisan Peanut Butter Dog Biscuit',
    description: 'Oat, banana & 100% natural organic peanut butter baked dog crunchie. 100% safe & tail-wagging tasty.',
    price: '£1.20',
    category: 'dog-menu',
    tags: ['Popular'],
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800'
  }
];

export const DAILY_SPECIALS: SpecialItem[] = [
  {
    id: 'sp1',
    day: 'Today’s Special',
    title: 'Middle-Eastern Salad Box Trio',
    description: 'Roasted butternut squash, za’atar couscous, tangy feta, pomegranate seeds & lemon tahini drizzle.',
    price: '£9.50',
    category: 'Salad Counter',
    badge: 'Fresh Today',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sp2',
    day: 'Soup of the Day',
    title: 'Spiced Sweet Potato & Coconut Soup',
    description: 'Slow-simmered with ginger & lemongrass, served with warm sourdough & salted butter.',
    price: '£6.95',
    category: 'Hot Counter',
    badge: 'Warming',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sp3',
    day: 'Baker’s Special',
    title: 'Warm Cardamom & Pistachio Swirl',
    description: 'Fresh out of the oven at 8:30 AM: laminated sweet dough infused with crushed green cardamom & roasted pistachios.',
    price: '£4.20',
    category: 'Fresh Bakes',
    badge: 'Freshly Baked',
    image: '/src/assets/images/homemade_cakes_display_1785772292203.jpg'
  }
];
