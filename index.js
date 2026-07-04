import express from "express";
import { connectDB, disconnectDB } from "./config/db.js";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import authRegister from "./rotas/auth.js";
import categoriesRoutes from "./rotas/getApiCategories.js";
import productsRoutes from "./rotas/getApiProducts.js";
import cartRoutes from "./rotas/listItem.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/auth", authRegister);
app.use("/api", categoriesRoutes);
app.use("/api", productsRoutes);
app.use("/api", cartRoutes);

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});


const server = app.listen(PORT, async () => {
    await connectDB();
    console.log("Server rodando na porta 3000");
});

process.on("unhandledRejection", (error) => {
    console.error("Unhandled Rejection:", error);
    server.close(async () => {
        await disconnectDB();
        process.exit(1);
    });
});

process.on("uncaughtException", async (error) => {
    console.error("Uncaught Exception:", error); 
    await  disconnectDB();
    process.exit(1);
});

process.on("SIGINT", async () => {
    console.log("Recebido SIGINT. Desconectando do banco de dados...");
    server.close(async () => {
        await disconnectDB();
        process.exit(0);
    });
});