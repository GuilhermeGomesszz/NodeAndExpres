import pkg from "@prisma/client";
import {PrismaPg} from "@prisma/adapter-pg";
import {Pool} from "pg";
import dotenv from "dotenv";

const { PrismaClient } = pkg;
dotenv.config();

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({adapter});

// Produtos
async function main() {
  console.log("🌱 Criando categorias e produtos...");

  await prisma.$connect();

  // Limpa os produtos e categorias
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  // Categorias
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: "Eletrônicos",
        description: "Smartphones, notebooks, acessórios e muito mais."
      }
    }),
    prisma.category.create({
      data: {
        name: "Roupas",
        description: "Moda masculina e feminina."
      }
    }),
    prisma.category.create({
      data: {
        name: "Livros",
        description: "Livros técnicos e de entretenimento."
      }
    }),
    prisma.category.create({
      data: {
        name: "Casa",
        description: "Itens para casa e decoração."
      }
    })
  ]);

  const categoriesByName = Object.fromEntries(categories.map((category) => [category.name, category]));

  const productsToCreate = [
    {
      name: "iPhone 16 Pro",
      description: "Apple iPhone 16 Pro 256GB",
      price: 8999.90,
      stock: 15,
      imageUrl: "https://picsum.photos/400?1",
      categoryName: "Eletrônicos"
    },
    {
      name: "MacBook Air M4",
      description: "Notebook Apple com chip M4",
      price: 12999.90,
      stock: 8,
      imageUrl: "https://picsum.photos/400?2",
      categoryName: "Eletrônicos"
    },
    {
      name: "Headset HyperX Cloud III",
      description: "Headset Gamer",
      price: 699.90,
      stock: 25,
      imageUrl: "https://picsum.photos/400?3",
      categoryName: "Eletrônicos"
    },
    {
      name: "Mouse Logitech G Pro X",
      description: "Mouse Gamer sem fio",
      price: 799.90,
      stock: 30,
      imageUrl: "https://picsum.photos/400?4",
      categoryName: "Eletrônicos"
    },
    {
      name: "Monitor LG UltraGear 27",
      description: "Monitor Gamer 165Hz",
      price: 1899.90,
      stock: 12,
      imageUrl: "https://picsum.photos/400?5",
      categoryName: "Eletrônicos"
    },
    {
      name: "Camiseta Básica Preta",
      description: "100% algodão",
      price: 69.90,
      stock: 100,
      imageUrl: "https://picsum.photos/400?6",
      categoryName: "Roupas"
    },
    {
      name: "Calça Jeans Slim",
      description: "Jeans azul escuro",
      price: 159.90,
      stock: 60,
      imageUrl: "https://picsum.photos/400?7",
      categoryName: "Roupas"
    },
    {
      name: "Clean Code",
      description: "Robert C. Martin",
      price: 99.90,
      stock: 50,
      imageUrl: "https://picsum.photos/400?8",
      categoryName: "Livros"
    },
    {
      name: "Arquitetura Limpa",
      description: "Clean Architecture",
      price: 119.90,
      stock: 40,
      imageUrl: "https://picsum.photos/400?9",
      categoryName: "Livros"
    },
    {
      name: "Cafeteira Elétrica",
      description: "12 xícaras",
      price: 249.90,
      stock: 18,
      imageUrl: "https://picsum.photos/400?10",
      categoryName: "Casa"
    },
    {
      name: "Air Fryer 5L",
      description: "Fritadeira sem óleo",
      price: 499.90,
      stock: 20,
      imageUrl: "https://picsum.photos/400?11",
      categoryName: "Casa"
    },
    {
      name: "Liquidificador 1400W",
      description: "Jarra de vidro",
      price: 299.90,
      stock: 22,
      imageUrl: "https://picsum.photos/400?12",
      categoryName: "Casa"
    }
  ];

  for (const product of productsToCreate) {
    const category = categoriesByName[product.categoryName];

    await prisma.product.create({
      data: {
        name: product.name,
        description: product.description,
        price: product.price,
        stock: product.stock,
        imageUrl: product.imageUrl,
        category: {
          connect: { id: category.id }
        }
      }
    });
  }

  console.log("✅ Produtos criados com sucesso!");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });