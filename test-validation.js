import { registerSchema, loginSchema, cartSchema, cartUpdateSchema } from './validators/validator.js';

const invalidRegister = registerSchema.safeParse({ name: 'A', email: 'invalido', password: '123' });
const invalidLogin = loginSchema.safeParse({ email: 'x', password: '1' });
const invalidCart = cartSchema.safeParse({ productId: '', quantity: 0 });
const invalidCartUpdate = cartUpdateSchema.safeParse({ quantity: 0 });

console.log('register:', invalidRegister.success ? 'ok' : invalidRegister.error.issues[0].message);
console.log('login:', invalidLogin.success ? 'ok' : invalidLogin.error.issues[0].message);
console.log('cart:', invalidCart.success ? 'ok' : invalidCart.error.issues[0].message);
console.log('cartUpdate:', invalidCartUpdate.success ? 'ok' : invalidCartUpdate.error.issues[0].message);
