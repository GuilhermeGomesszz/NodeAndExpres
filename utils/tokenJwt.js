import jwt from "jsonwebtoken";
import dotenv from "dotenv";

export const tokenVerification = (id, res) => {
    const payload = { id };
    const secret = process.env.JWT_SECRET;
    const expiresIn = process.env.JWT_EXPIRE_IN || "7d";

    if (!secret) {
        throw new Error("Token não gerado");
    }

    const token = jwt.sign(payload, secret, { expiresIn });

    res.cookie("jwt", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: (1000 * 60 * 60 * 24) * 7,
    });

    return token;
}