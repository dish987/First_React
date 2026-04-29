import express from "express";
import cors from "cors";
import { url } from "inspector";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/:share", async (req, res) => {
    try {
        const share = req.params.share;
        const response = await fetch(`https://jsonplaceholder.typicode.com/${share}`);
        
        if (!response.ok) throw new Error("Erro na API externa");

        const data = await response.json();

        if (!Array.isArray(data)) {
             return res.json([]); 
        }

        const mappedData = data.map(item => ({
            id: item.id,
            titulo: item.title || item.name || "Sem título",
            conteudo: item.body || "Sem conteúdo"
        }));

        res.json(mappedData);

    } catch (error) {
        console.error("Erro no Node:", error.message);
        res.status(500).json([]); 
    }
});

app.listen(PORT, () => {
    console.log(`Servidor ligado em: http://localhost:${PORT}`);
})