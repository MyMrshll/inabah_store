const { PrismaClient } = require('../src/generated/prisma');
const prisma = new PrismaClient();

async function main() {
  // Buat user admin
  const admin = await prisma.user.create({
    data: {
      name: "Admin",
      email: "admin@example.com",
      password: "hashedpassword", // pakai bcrypt jika produksi
      role: "admin",
    },
  });

  // Buat kategori
  const elektronik = await prisma.category.create({
    data: { name: "Elektronik" },
  });

  const fashion = await prisma.category.create({
    data: { name: "Fashion" },
  });

  // Buat produk
  await prisma.product.createMany({
    data: [
      {
        name: "Laptop Asus",
        description: "Laptop gaming",
        price: 15000000,
        stock: 10,
        categoryId: elektronik.id,
      },
      {
        name: "Kaos Polos",
        description: "Bahan cotton combed 30s",
        price: 75000,
        stock: 50,
        categoryId: fashion.id,
      },
    ],
  });

  // Buat order + item
  const order = await prisma.order.create({
    data: {
      userId: admin.id,
      status: "pending",
      orderItems: {
        create: [
          {
            productId: 1,
            quantity: 1,
            priceAtPurchase: 15000000,
          },
          {
            productId: 2,
            quantity: 2,
            priceAtPurchase: 75000,
          },
        ],
      },
    },
  });

  console.log("✅ Dummy data berhasil dimasukkan.");
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
