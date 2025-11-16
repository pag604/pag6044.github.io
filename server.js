const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/guardar", (req, res) => {
    const data = JSON.parse(fs.readFileSync("resultados.json", "utf8"));
    data.push(req.body);
    fs.writeFileSync("resultados.json", JSON.stringify(data, null, 2));
    res.json({ ok: true });
});

app.listen(3000, () => console.log("Servidor iniciado en http://localhost:3000"));
