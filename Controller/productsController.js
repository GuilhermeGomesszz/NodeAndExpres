import { prisma } from "../config/db.js";

const getProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      orderBy: {
        createdAt: "desc"
      },
      include: {
        category: true
      }
    });

    return res.status(200).json(products);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao buscar produtos", error: error.message });
  }
};

export { getProducts };
