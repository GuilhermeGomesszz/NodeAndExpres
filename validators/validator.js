import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().trim().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
});

export const cartSchema = z.object({
  productId: z.string().trim().min(1, 'productId é obrigatório'),
  quantity: z.number().int().positive('quantity deve ser um número inteiro positivo').optional().default(1),
});

export const cartUpdateSchema = z.object({
  quantity: z.number().int().positive('quantity deve ser um número inteiro positivo'),
});
