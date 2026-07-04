import express from "express";
import bcrypt from "bcryptjs"
import {prisma} from "../config/db.js"
import {tokenVerification}  from "../utils/tokenJwt.js";
import { registerSchema, loginSchema } from "../validators/validator.js";


const authRegister = async (req, res) => {
    try {
        const parsed = registerSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({ message: parsed.error.issues[0].message });
        }

        const { name, email, password } = parsed.data;

        // 1. Verifica se o e-mail já existe
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: "Email já cadastrado" });
        }

        // 2. Criptografa a senha
        const salt = await bcrypt.genSalt(10);
        const hashed = await bcrypt.hash(password, salt);

        // 3. Cria o usuário no banco (com await!)
        const newUser = await prisma.user.create({
            data: { name, password: hashed, email }
        });

        // 4. Gera o token (salva no cookie dentro da função)
        const token = tokenVerification(newUser.id, res);

        // 5. Retorna a resposta final COM o token no JSON para você ver
        return res.status(201).json({
            status: "Success",
            message: "Usuário cadastrado com sucesso",
            token: token, // 👈 Agora ele aparece no seu client (Postman/Insomnia)
            data: { id: newUser.id, name: newUser.name, email: newUser.email }
        });
    } catch (error) {
        return res.status(500).json({ message: "Erro interno no servidor", error: error.message });
    }
};

const authLogin = async (req, res) => {
    try {
        const parsed = loginSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({ message: parsed.error.issues[0].message });
        }

        const { email, password } = parsed.data;

        // 1. Busca o usuário (com await!)
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return res.status(400).json({ message: "Usuário não encontrado" });
        }

        // 2. Compara a senha
        const compare = await bcrypt.compare(password, user.password);
        if (!compare) {
            return res.status(400).json({ message: "Senha incorreta" });
        }

        // 3. Gera o token
        const token = tokenVerification(user.id, res);

        // 4. Retorna o sucesso COM o token
        return res.status(200).json({
            status: "Success",
            message: "Login bem sucedido",
            token: token, // 👈 Agora ele aparece aqui também
            data: { id: user.id, name: user.name, email: user.email }
        });
    } catch (error) {
        return res.status(500).json({ message: "Erro interno no servidor", error: error.message });
    }
};

const logout = (req, res) => {
    res.cookie("jwt", "", {
        httpOnly: true,
        expires: new Date(0)
    });
    return res.status(200).json({ message: "logout successful" });
};

export { authRegister, authLogin, logout };