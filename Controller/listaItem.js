import { prisma } from "../config/db.js";
import { cartUpdateSchema } from "../validators/validator.js";

const listItems = async (req, res) => {
  try {
    const userId = req.user?.userId || req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Usuário não autenticado" });
    }

    const cartItems = await prisma.cartItem.findMany({
      where: { userId },
      include: {
        product: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json(cartItems);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao listar itens do carrinho", error: error.message });
  }
};

const updateCartItem = async (req, res) => {
  try {
    const userId = req.user?.userId || req.user?.id;
    const { id } = req.params;
    const parsed = cartUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: parsed.error.issues[0].message });
    }

    const { quantity } = parsed.data;

    if (!userId) {
      return res.status(401).json({ message: "Usuário não autenticado" });
    }

    if (!id) {
      return res.status(400).json({ message: "ID do item do carrinho é obrigatório" });
    }

    const existingItem = await prisma.cartItem.findFirst({
      where: { id, userId },
    });

    if (!existingItem) {
      return res.status(404).json({ message: "Item do carrinho não encontrado" });
    }

    const updatedItem = await prisma.cartItem.update({
      where: { id },
      data: { quantity: Number(quantity) },
    });

    return res.status(200).json(updatedItem);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao atualizar item do carrinho", error: error.message });
  }
};

const removeCartItem = async (req, res) => {
  try {
    const userId = req.user?.userId || req.user?.id;
    const { id } = req.params;

    if (!userId) {
      return res.status(401).json({ message: "Usuário não autenticado" });
    }

    const existingItem = await prisma.cartItem.findFirst({
      where: { id, userId },
    });

    if (!existingItem) {
      return res.status(404).json({ message: "Item do carrinho não encontrado" });
    }

    await prisma.cartItem.delete({ where: { id } });

    return res.status(200).json({ message: "Item removido do carrinho com sucesso" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erro ao remover item do carrinho", error: error.message });
  }
};

export { listItems, updateCartItem, removeCartItem };
