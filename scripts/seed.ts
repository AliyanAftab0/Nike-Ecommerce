import { db } from "../src/lib/db";
import { products, users, coupons, accounts } from "../src/lib/schema";
import { hash } from "@node-rs/argon2";

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Clear existing data
    console.log("Cleaning up existing data...");
    await db.delete(coupons);
    await db.delete(products);
    await db.delete(accounts);
    await db.delete(users);
    
    // Create admin user
    console.log("Creating admin user...");
    const adminId = crypto.randomUUID();
    const hashedPassword = await hash("admin123", {
      memoryCost: 19456,
      timeCost: 2,
      outputLen: 32,
      parallelism: 1,
    });

    await db.insert(users).values({
      id: adminId,
      name: "Admin User",
      email: "admin@nike-ecom.com",
      emailVerified: true,
      role: "admin",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await db.insert(accounts).values({
      id: crypto.randomUUID(),
      accountId: "admin@nike-ecom.com",
      providerId: "credential",
      userId: adminId,
      password: hashedPassword,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    console.log("✅ Admin user and account created (email: admin@nike-ecom.com, password: admin123)");

    // Seed Nike Products
    console.log("Seeding Nike products...");
    
    const nikeProducts = [
      {
        name: "Nike Air Max 90",
        description: "Nothing as fly, nothing as comfortable, nothing as proven. The Nike Air Max 90 stays true to its OG running roots with the iconic Waffle sole, stitched overlays and classic TPU accents. Fresh colors give a modern look while Max Air cushioning adds comfort to your journey.",
        price: "129.99",
        stock: 50,
        sku: "NAM90-001",
        category: "Lifestyle",
        images: [
          "/hero_shoe_lifestyle_1766695698889.png",
          "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1964&auto=format&fit=crop"
        ],
        sizes: [
          { size: "7", stock: 5 },
          { size: "8", stock: 10 },
          { size: "9", stock: 15 },
          { size: "10", stock: 12 },
          { size: "11", stock: 8 }
        ],
        status: "active"
      },
      {
        name: "Nike Air Force 1 '07",
        description: "The radiance lives on in the Nike Air Force 1 '07, the basketball original that puts a fresh spin on what you know best: crisp leather, bold colors and the perfect amount of flash to make you shine.",
        price: "110.00",
        stock: 75,
        sku: "NAF1-007",
        category: "Lifestyle",
        images: [
          "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1925&auto=format&fit=crop",
          "/hero_shoe_lifestyle_1766695698889.png"
        ],
        sizes: [
          { size: "7", stock: 10 },
          { size: "8", stock: 15 },
          { size: "9", stock: 20 },
          { size: "10", stock: 18 },
          { size: "11", stock: 12 }
        ],
        status: "active"
      },
      {
        name: "Nike Dunk Low Retro",
        description: "Created for the hardwood but taken to the streets, the '80s b-ball icon returns with classic details and throwback hoops flair. Channeling vintage style back onto the streets, its padded, low-cut collar lets you take your game anywhere—in comfort.",
        price: "115.00",
        stock: 40,
        sku: "NDL-RET-001",
        category: "Lifestyle",
        images: [
          "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2012&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1996&auto=format&fit=crop"
        ],
        sizes: [
          { size: "7", stock: 5 },
          { size: "8", stock: 8 },
          { size: "9", stock: 12 },
          { size: "10", stock: 10 },
          { size: "11", stock: 5 }
        ],
        status: "active"
      },
      {
        name: "Nike Pegasus 40",
        description: "A springy ride for any run, the Peg's familiar, just-for-you feel returns to help you accomplish your goals. This version has the same responsiveness and neutral support you love but with improved comfort in those sensitive areas.",
        price: "140.00",
        stock: 60,
        sku: "NP40-001",
        category: "Running",
        images: [
          "/hero_shoe_running_1766695659246.png",
          "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=2080&auto=format&fit=crop"
        ],
        sizes: [
          { size: "7", stock: 8 },
          { size: "8", stock: 12 },
          { size: "9", stock: 15 },
          { size: "10", stock: 15 },
          { size: "11", stock: 10 }
        ],
        status: "active"
      },
      {
        name: "Nike ZoomX Vaporfly Next% 3",
        description: "Streamlined for competition, the Nike ZoomX Vaporfly Next% 3 is all about the speed you need to take on the competition. We fine-tuned the fit with an updated collar and midfoot strap. From there, we stacked the midsole with the thick, lightweight ZoomX foam you love.",
        price: "259.99",
        stock: 25,
        sku: "NVF-NXT3",
        category: "Running",
        images: [
          "/hero_shoe_running_1766695659246.png",
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop"
        ],
        sizes: [
          { size: "8", stock: 5 },
          { size: "9", stock: 8 },
          { size: "10", stock: 7 },
          { size: "11", stock: 5 }
        ],
        status: "active"
      },
      {
        name: "Nike Blazer Mid '77 Vintage",
        description: "In the '70s, Nike was the new shoe on the block. So new in fact, we were still breaking into the basketball scene and testing prototypes on the feet of our local team. Of course, the design improved over the years, but the name stuck. The Nike Blazer Mid '77 Vintage—classic since the beginning.",
        price: "105.00",
        stock: 35,
        sku: "NBM77-VIN",
        category: "Lifestyle",
        images: [
          "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1964&auto=format&fit=crop"
        ],
        sizes: [
          { size: "7", stock: 5 },
          { size: "8", stock: 7 },
          { size: "9", stock: 10 },
          { size: "10", stock: 8 },
          { size: "11", stock: 5 }
        ],
        status: "active"
      },
      {
        name: "Nike React Infinity 3",
        description: "A max-cushioned, supportive running shoe, the Nike React Infinity 3 continues to help keep you running. We added Flywire technology for an enhanced fit and feel. It gives you a soft, smooth ride with high energy return to help you stay on your feet today, tomorrow and beyond.",
        price: "165.00",
        stock: 45,
        sku: "NRI3-001",
        category: "Running",
        images: [
          "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=2071&auto=format&fit=crop"
        ],
        sizes: [
          { size: "7", stock: 6 },
          { size: "8", stock: 10 },
          { size: "9", stock: 12 },
          { size: "10", stock: 10 },
          { size: "11", stock: 7 }
        ],
        status: "active"
      },
      {
        name: "Nike Court Vision Low",
        description: "Inspired by basketball shoes of the '80s, the Nike Court Vision Low emulates the old-school look you love with a midfoot strap and sleek upper. Its plush collar and super-soft lining provide comfort while you juke and jam.",
        price: "75.00",
        stock: 55,
        sku: "NCV-LOW-001",
        category: "Lifestyle",
        images: [
          "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1471341971476-ae13ff5eb68c?q=80&w=1932&auto=format&fit=crop"
        ],
        sizes: [
          { size: "7", stock: 8 },
          { size: "8", stock: 12 },
          { size: "9", stock: 15 },
          { size: "10", stock: 12 },
          { size: "11", stock: 8 }
        ],
        status: "active"
      },
      {
        name: "Nike Air Max 270",
        description: "Nike's first lifestyle Air Max brings you style, comfort and big attitude in the Nike Air Max 270. The design draws inspiration from Air Max icons, showcasing Nike's greatest innovation with its large window and the heel unit.",
        price: "160.00",
        stock: 42,
        sku: "NAM270-001",
        category: "Lifestyle",
        images: [
          "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1520316587275-5e4f06f355e6?q=80&w=2070&auto=format&fit=crop"
        ],
        sizes: [
          { size: "7", stock: 6 },
          { size: "8", stock: 10 },
          { size: "9", stock: 12 },
          { size: "10", stock: 10 },
          { size: "11", stock: 4 }
        ],
        status: "active"
      },
      {
        name: "Nike Metcon 9",
        description: "We're all one walk, run or workout away from a good mood—and the Nike Metcon 9 can help get you there. It matches stability and durability with flexibility and comfortable cushioning, ideal for lifting, cardio work and everything in between.",
        price: "150.00",
        stock: 38,
        sku: "NM9-001",
        category: "Training",
        images: [
          "/hero_shoe_basketball_1766695676676.png",
          "https://images.unsplash.com/photo-1526170315870-ef68ea65888e?q=80&w=2070&auto=format&fit=crop"
        ],
        sizes: [
          { size: "7", stock: 5 },
          { size: "8", stock: 8 },
          { size: "9", stock: 10 },
          { size: "10", stock: 10 },
          { size: "11", stock: 5 }
        ],
        status: "active"
      },
    ];

    await db.insert(products).values(nikeProducts);
    console.log(`✅ ${nikeProducts.length} Nike products seeded`);

    // Seed coupons
    console.log("Seeding coupons...");
    const now = new Date();
    const futureDate = new Date();
    futureDate.setMonth(futureDate.getMonth() + 3);

    await db.insert(coupons).values([
      {
        code: "WELCOME10",
        discountType: "percent",
        discountValue: "10",
        maxUses: 100,
        usedCount: 0,
        expiresAt: futureDate,
      },
      {
        code: "SAVE20",
        discountType: "percent",
        discountValue: "20",
        maxUses: 50,
        usedCount: 0,
        expiresAt: futureDate,
      },
      {
        code: "FREESHIP",
        discountType: "fixed",
        discountValue: "10.00",
        maxUses: null,
        usedCount: 0,
        expiresAt: null,
      },
    ]);
    console.log("✅ Coupons seeded");

    console.log("\n✅ Database seeded successfully!");
    console.log("\n📝 Admin credentials:");
    console.log("   Email: admin@nike-ecom.com");
    console.log("   Password: admin123");
    console.log("\n🎟️  Coupon codes:");
    console.log("   WELCOME10 - 10% off");
    console.log("   SAVE20 - 20% off");
    console.log("   FREESHIP - $10 off shipping\n");
    
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }

  process.exit(0);
}

seed();
