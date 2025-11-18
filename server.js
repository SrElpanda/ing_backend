require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Ruta equivalente a Flask: "/api/tramites"
app.get("/api/tramites", async (req, res) => {
    const q = req.query.q || "";
    const like = `%${q}%`;

    try {
        const [rows] = await pool.query(
            `SELECT titulo, descripcion, url_oficial, fecha_fin
            FROM tramites
            WHERE titulo LIKE ? OR descripcion LIKE ?`,
            [like, like]
        );

        res.json(rows);
    } catch (err) {
        console.error("ERROR EN CONSULTA:", err);
        res.status(500).json({ error: "Error interno del servidor" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
