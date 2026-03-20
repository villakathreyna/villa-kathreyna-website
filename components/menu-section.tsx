"use client"

import { motion } from "framer-motion"

interface MenuItem {
  name: string
  price: number
  description: string
}

interface MenuCategory {
  title: string
  emoji: string
  items: MenuItem[]
}

const menuCategories: MenuCategory[] = [
  {
    title: "ALA CARTE",
    emoji: "🍽️",
    items: [
      { name: "Crispy Pata", price: 640, description: "Deep-fried front pork leg that is crispy on the outside and moist inside." },
      { name: "Half Fried Chicken", price: 275, description: "Mouthwatering in-house specialty fried chicken, good for sharing." },
      { name: "Crispy Lechon Kawali", price: 260, description: "Desirable crispy deep-fried pork belly." },
      { name: "Pan Grilled Liempo", price: 295, description: "Definitely as tasty as your traditional pork barbecue." },
      { name: "Chicken Pork Adobo", price: 230, description: "Rich, dark marinated chicken and pork stew." },
    ],
  },
  {
    title: "NILAGA & SINIGANG",
    emoji: "🍲",
    items: [
      { name: "Nilagang Bulalo", price: 385, description: "Boiled beef shanks with bone marrow cooked in a delicious Batangas recipe." },
      { name: "Nilagang Baka Batangas", price: 265, description: "Boiled beef brisket and short ribs soup." },
      { name: "Sinigang na Baboy", price: 265, description: "Pork and vegetables in a tamarind-based soup." },
      { name: "Sinigang na Hipon", price: 285, description: "Fresh shrimp and vegetables in a tamarind-based soup." },
      { name: "Sinigang sa Miso", price: 295, description: "Maya-maya fish in a tamarind and miso combination soup." },
    ],
  },
  {
    title: "FILIPINO BREAKFAST",
    emoji: "🍳",
    items: [
      { name: "Beef Tapa", price: 200, description: "Marinated beef sirloin stir-fried to perfection. Served with egg, pickled papaya & garlic rice." },
      { name: "Daing na Bangus", price: 220, description: "Milkfish marinated in vinegar and garlic, fried till golden brown. Served with egg, pickled papaya & garlic rice." },
      { name: "Native Longganisa", price: 200, description: "Northern-style sausage seasoned with garlic, black pepper, and spices. Served with egg, pickled papaya & garlic rice." },
      { name: "Pork Tocino", price: 200, description: "Authentic Kapampangan sweet marinated pork. Served with egg, pickled papaya & garlic rice." },
    ],
  },
  {
    title: "SAVERS MEAL",
    emoji: "🍗",
    items: [
      { name: "1-pc Chicken with Rice & Iced Tea", price: 140, description: "" },
      { name: "2-pc Chicken with Rice & Iced Tea", price: 215, description: "" },
      { name: "Spaghetti & 1-pc Chicken with Iced Tea", price: 150, description: "" },
      { name: "Spaghetti with Iced Tea", price: 90, description: "" },
      { name: "Cheeseburger & Fries with Iced Tea", price: 140, description: "" },
      { name: "Cheeseburger & Spaghetti with Iced Tea", price: 145, description: "" },
    ],
  },
  {
    title: "RICE",
    emoji: "🍚",
    items: [
      { name: "Plain Steamed Rice", price: 35, description: "Fragrant steamed white rice." },
      { name: "Garlic Rice", price: 50, description: "Stir-fried rice with golden brown garlic." },
      { name: "Yang Chow Rice", price: 120, description: "Chinese fried rice with chorizo, egg, green peas, and Chinese kangkong." },
    ],
  },
  {
    title: "APPETIZERS",
    emoji: "🍢",
    items: [
      { name: "Tokwa't Baboy", price: 190, description: "Fried pork and tofu with special vinegar and onions." },
      { name: "Calamares Fritos", price: 265, description: "Deep-fried squid rings." },
      { name: "Spicy Sisig", price: 220, description: "Crispy spiced minced pork mask." },
      { name: "French Fries", price: 110, description: "Shoestring fries fried until crispy and served hot." },
      { name: "Spicy Chicken Wings", price: 250, description: "Succulent spicy fried chicken wings." },
      { name: "Chicharon Bulaklak", price: 225, description: "Deep-fried pork ruffle fats cooked to perfect crispiness." },
    ],
  },
  {
    title: "SOUPS",
    emoji: "🍜",
    items: [
      { name: "La Paz Batchoy", price: 175, description: "Ilonggo noodle soup with pork entrails and cracklings." },
      { name: "Goto Batangas", price: 235, description: "Filipino soup with beef offals, tendons, ginger, and garlic." },
      { name: "Crab & Corn Chowder", price: 150, description: "Rich soup with crab and corn." },
      { name: "Molo Soup", price: 200, description: "Soup with meat-filled dumplings, shredded chicken, and robust broth." },
    ],
  },
  {
    title: "VEGETABLES",
    emoji: "🥬",
    items: [
      { name: "Chopsuey", price: 205, description: "Chinese stir-fried mixed vegetables in special seasoning." },
      { name: "Crispy Pinakbet", price: 225, description: "Northern vegetables simmered in shrimp paste topped with crispy pork belly." },
    ],
  },
  {
    title: "SANDWICHES",
    emoji: "🥪",
    items: [
      { name: "Cheeseburger", price: 165, description: "American-style burger topped with cheddar cheese." },
      { name: "Sogo Classic Clubhouse", price: 200, description: "Double-decker sandwich with ham, cheese, egg, and chicken." },
      { name: "Grilled Ham & Cheese", price: 135, description: "Classic grilled sandwich with ham and cheese." },
    ],
  },
  {
    title: "DESSERTS",
    emoji: "🍰",
    items: [
      { name: "Leche Flan", price: 60, description: "Smooth caramel custard topped with sweet macapuno." },
      { name: "Fruit Salad", price: 100, description: "Creamy blend of assorted fruit preserves." },
      { name: "Halo-Halo", price: 125, description: "Icy Filipino dessert with assorted sweet preserves." },
    ],
  },
  {
    title: "JUICES",
    emoji: "🥤",
    items: [
      { name: "Pineapple Juice", price: 65, description: "" },
      { name: "Mango Juice", price: 65, description: "" },
      { name: "Calamansi Juice", price: 65, description: "" },
    ],
  },
  {
    title: "TEA & COFFEE",
    emoji: "🥤",
    items: [
      { name: "Iced Tea (Lemon)", price: 45, description: "" },
      { name: "Red Iced Tea", price: 45, description: "" },
      { name: "Hot Tea", price: 45, description: "" },
      { name: "Coffee (3-in-1)", price: 45, description: "" },
      { name: "Milo (Hot / Cold)", price: 45, description: "" },
    ],
  },
  {
    title: "OTHER BEVERAGES",
    emoji: "🥤",
    items: [
      { name: "Milk (Hot / Cold)", price: 70, description: "" },
      { name: "Softdrinks (Can)", price: 95, description: "" },
      { name: "Mineral Water (500 ml)", price: 35, description: "" },
    ],
  },
  {
    title: "BEER (CAN)",
    emoji: "🍺",
    items: [
      { name: "Red Horse", price: 115, description: "" },
      { name: "San Mig Light", price: 115, description: "" },
      { name: "San Miguel Pale Pilsen", price: 115, description: "" },
      { name: "San Miguel Flavored Beer (Apple or Lemon)", price: 115, description: "" },
    ],
  },
  {
    title: "BEER BITES PROMO",
    emoji: "🍺",
    items: [
      { 
        name: "Beer Bites Bundle", 
        price: 410, 
        description: "Includes 3 Beer Cans (same kind) & 1 Beer Bites of your choice: Crispy Chicken Skin, Sautéed Sweet & Spicy Hotdog, or Tofu Sisig." 
      },
    ],
  },
]

export default function MenuSection() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-[#0D7377] to-[#1A1A1A] py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="font-cinzel-decorative text-4xl md:text-5xl font-bold text-[#D4AF37] mb-4">
            🍽️ VILLA KATHREYNA RESTAURANT
          </h1>
          <p className="text-[#F5DEB3] text-lg">Authentic Filipino Cuisine</p>
        </motion.div>

        {/* Menu Categories */}
        <div className="space-y-12">
          {menuCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="bg-[#1A1A1A]/50 backdrop-blur-sm border border-[#D4AF37]/30 rounded-lg p-8"
            >
              {/* Category Title */}
              <h2 className="text-2xl md:text-3xl font-cinzel text-[#D4AF37] mb-6 pb-4 border-b border-[#D4AF37]/50">
                {category.emoji} {category.title}
              </h2>

              {/* Menu Items Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: itemIndex * 0.05 }}
                    className="group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-[#F5DEB3] font-cormorant text-xl font-semibold group-hover:text-[#D4AF37] transition-colors">
                        {item.name}
                      </h3>
                      <span className="text-[#D4AF37] font-cinzel font-bold whitespace-nowrap ml-4">
                        ₱{item.price}
                      </span>
                    </div>
                    {item.description && (
                      <p className="text-[#C5A028] text-sm font-cormorant leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16 text-[#C5A028]"
        >
          <p className="text-sm italic">For reservations and special requests, please contact us</p>
          <p className="text-sm italic">Call: 0977 627 1360 or 054 341 3605</p>
        </motion.div>
      </div>
    </section>
  )
}
