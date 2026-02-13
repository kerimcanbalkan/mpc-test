import prisma from "@/lib/db";

async function main() {
  // Single realistic product
  const productData = {
    name: "Apple iPhone 15",
    description:
      "The latest iPhone with A17 Bionic chip, improved camera, and longer battery life.",
    imageUrl:
      "https://images.pexels.com/photos/18525574/pexels-photo-18525574.jpeg",
    variants: [
      { name: "128GB", price: 999.99, stock: 50 },
      { name: "256GB", price: 1149.99, stock: 30 },
    ],
  };

  // Create the product
  const product = await prisma.product.create({
    data: {
      name: productData.name,
      description: productData.description,
      imageUrl: productData.imageUrl,
      variants: {
        create: productData.variants,
      },
    },
    include: {
      variants: true,
    },
  });

  console.log("Created Product:", product);

  // Optional: fetch all products to verify
  const allProducts = await prisma.product.findMany({
    include: { variants: true },
  });

  console.log("All products:", JSON.stringify(allProducts, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
