import { prisma } from "../config/db.js";
import { cartSchema } from "../validators/validator.js";

const addToCart = async (req, res) => {
  try {
    const parsed = cartSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.issues[0].message });
    }

    const { productId, quantity } = parsed.data;
    const userId = req.user?.userId || req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Usuário não autenticado" });
    }

    if (!productId) {
      return res.status(400).json({ message: "productId é obrigatório" });
    }

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }

    const existingItem = await prisma.cartItem.findUnique({
      where: {
        userId_productId: {
          userId,
          productId,
        },
      },
    });

    let cartItem;

    if (existingItem) {
      cartItem = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: existingItem.quantity + Number(quantity),
        },
      });
    } else {
      cartItem = await prisma.cartItem.create({
        data: {
          userId,
          productId,
          quantity: Number(quantity),
        },
      });
    }

    return res.status(200).json({
      message: "Produto adicionado ao carrinho",
      cartItem,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao adicionar ao carrinho", error: error.message });
  }
};

export { addToCart };
