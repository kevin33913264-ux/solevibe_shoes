import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const products = [
  {
    name: "Urban Wanderer",
    description: "舒適的休閒運動鞋，適合日常穿著",
    category: "casual",
    price: 3999,
    imageUrl: "/manus-storage/urban_wanderer_1c57c13d.png",
    sizes: JSON.stringify(["6", "7", "8", "9", "10", "11", "12"]),
    stock: 50,
    featured: 1,
  },
  {
    name: "CloudStep Sneakers",
    description: "輕量級跑步鞋，提供卓越的舒適度",
    category: "casual",
    price: 4499,
    imageUrl: "/manus-storage/cloudstep_sneakers_c31bebfd.png",
    sizes: JSON.stringify(["6", "7", "8", "9", "10", "11", "12"]),
    stock: 45,
    featured: 1,
  },
  {
    name: "Vintage Runner",
    description: "復古風格的跑步鞋，經典設計",
    category: "casual",
    price: 3799,
    imageUrl: "/manus-storage/vintage_runner_0685526f.png",
    sizes: JSON.stringify(["6", "7", "8", "9", "10", "11", "12"]),
    stock: 40,
    featured: 1,
  },
  {
    name: "Retro High Top",
    description: "高筒復古籃球鞋，時尚百搭",
    category: "casual",
    price: 4299,
    imageUrl: "/manus-storage/retro_high_top_99319f62.png",
    sizes: JSON.stringify(["6", "7", "8", "9", "10", "11", "12"]),
    stock: 35,
    featured: 1,
  },
  {
    name: "Executive Oxford",
    description: "經典商務牛津鞋，專業正式",
    category: "formal",
    price: 5999,
    imageUrl: "/manus-storage/executive_oxford_c260047c.png",
    sizes: JSON.stringify(["6", "7", "8", "9", "10", "11", "12"]),
    stock: 30,
    featured: 1,
  },
  {
    name: "Midnight Derby",
    description: "深色德比鞋，適合各種正式場合",
    category: "formal",
    price: 5499,
    imageUrl: "/manus-storage/midnight_derby_75e0abdb.png",
    sizes: JSON.stringify(["6", "7", "8", "9", "10", "11", "12"]),
    stock: 28,
    featured: 1,
  },
  {
    name: "Classic Loafer",
    description: "經典樂福鞋，優雅舒適",
    category: "formal",
    price: 5299,
    imageUrl: "/manus-storage/classic_loafer_8128e992.png",
    sizes: JSON.stringify(["6", "7", "8", "9", "10", "11", "12"]),
    stock: 32,
    featured: 0,
  },
  {
    name: "Polished Monk Strap",
    description: "僧侶帶皮鞋，精緻設計",
    category: "formal",
    price: 5799,
    imageUrl: "/manus-storage/polished_monk_strap_c38708c9.png",
    sizes: JSON.stringify(["6", "7", "8", "9", "10", "11", "12"]),
    stock: 25,
    featured: 0,
  },
  {
    name: "Premium Shoe Horn",
    description: "優質鞋拔，方便穿脫",
    category: "accessories",
    price: 299,
    imageUrl: "/manus-storage/premium_shoe_horn_4dc8c967.png",
    sizes: JSON.stringify(["One Size"]),
    stock: 100,
    featured: 0,
  },
  {
    name: "Cedar Shoe Tree",
    description: "天然雪松鞋撐，保持鞋形",
    category: "essentials",
    price: 899,
    imageUrl: "/manus-storage/cedar_shoe_tree_7c67ca22.png",
    sizes: JSON.stringify(["6-8", "9-11", "12+"]),
    stock: 60,
    featured: 0,
  },
  {
    name: "Travel Shoe Bag",
    description: "旅行鞋袋，便攜收納",
    category: "essentials",
    price: 599,
    imageUrl: "/manus-storage/travel_shoe_bag_d8f5c2fd.png",
    sizes: JSON.stringify(["One Size"]),
    stock: 80,
    featured: 0,
  },
  {
    name: "Quick Clean Kit",
    description: "快速清潔套組，保持鞋子潔淨",
    category: "essentials",
    price: 799,
    imageUrl: "/manus-storage/quick_clean_kit_6628e78b.png",
    sizes: JSON.stringify(["One Size"]),
    stock: 70,
    featured: 0,
  },
  {
    name: "Cushioning Insoles",
    description: "舒適墊片，減輕腳部壓力",
    category: "essentials",
    price: 499,
    imageUrl: "/manus-storage/cushioning_insoles_3d7e5056.png",
    sizes: JSON.stringify(["6-8", "9-11", "12+"]),
    stock: 90,
    featured: 0,
  },
  {
    name: "Waxed Cotton Laces",
    description: "蠟質棉鞋帶，耐用防水",
    category: "accessories",
    price: 199,
    imageUrl: "/manus-storage/waxed_cotton_laces_6b070736.png",
    sizes: JSON.stringify(["One Size"]),
    stock: 120,
    featured: 0,
  },
  {
    name: "Odor Neutralizer",
    description: "除臭噴霧，清新鞋內環境",
    category: "essentials",
    price: 399,
    imageUrl: "/manus-storage/odor_neutralizer_3ebcc67a.png",
    sizes: JSON.stringify(["One Size"]),
    stock: 75,
    featured: 0,
  },
  {
    name: "Waterproof Protector",
    description: "防水保護劑，延長鞋子壽命",
    category: "essentials",
    price: 449,
    imageUrl: "/manus-storage/waterproof_protector_bb25703c.png",
    sizes: JSON.stringify(["One Size"]),
    stock: 65,
    featured: 0,
  },
];

async function seedProducts() {
  const connection = await mysql.createConnection(process.env.DATABASE_URL);

  try {
    for (const product of products) {
      await connection.execute(
        `INSERT INTO products (name, description, category, price, imageUrl, sizes, stock, featured) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          product.name,
          product.description,
          product.category,
          product.price,
          product.imageUrl,
          product.sizes,
          product.stock,
          product.featured,
        ]
      );
      console.log(`✓ Added: ${product.name}`);
    }
    console.log("\n✓ All products seeded successfully!");
  } catch (error) {
    console.error("Error seeding products:", error);
  } finally {
    await connection.end();
  }
}

seedProducts();
