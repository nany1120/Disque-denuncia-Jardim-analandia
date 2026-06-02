const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("denuncias.db");

// usuários
db.run(`
CREATE TABLE IF NOT EXISTS users (
id INTEGER PRIMARY KEY AUTOINCREMENT,
username TEXT UNIQUE,
password TEXT
)`);

// denúncias
{
  "name": "seguranca-bairro",
  "version": "1.0.0",
  "main": "server.js",
  "dependencies": {
    "bcrypt": "^5.1.0",
    "cors": "^2.8.5",
    "express": "^4.18.2",
    "jsonwebtoken": "^9.0.0",
    "node-cron": "^3.0.3",
    "nodemailer": "^6.9.0",
    "sqlite3": "^5.1.6"
db.run(`
CREATE TABLE IF NOT EXISTS denuncias (
id INTEGER PRIMARY KEY AUTOINCREMENT,
tipo TEXT,
local TEXT,
data TEXT,
descricao TEXT
)`);

module.exports = db;
    const jwt = require("jsonwebtoken");
const SECRET = "segredo_super_seguro";

function auth(req, res, next) {
    const token = req.headers.authorization;

    if (!token) return res.send({ error: "Sem token" });

    try {
        const decoded = jwt.verify(token, SECRET);
        req.user = decoded;
        next();
    } catch {
        res.send({ error: "Token inválido" });
    }
}

module.exports = { auth, SECRET };
    const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const db = require("./db");
const { auth, SECRET } = require("./auth");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("../public"));

/* ---------------- USERS ---------------- */

// cadastro
app.post("/register", async (req, res) => {
    const { username, password } = req.body;

    const hash = await bcrypt.hash(password, 10);

    db.run(
        "INSERT INTO users (username, password) VALUES (?, ?)",
        [username, hash],
        (err) => {
            if (err) return res.send({ error: "Usuário já existe" });
            res.send({ msg: "Usuário criado!" });
        }
    );
});

// login
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    db.get("SELECT * FROM users WHERE username = ?", [username], async (err, user) => {
        if (!user) return res.send({ error: "Usuário não encontrado" });

        const ok = await bcrypt.compare(password, user.password);

        if (!ok) return res.send({ error: "Senha inválida" });

        const token = jwt.sign(
            { id: user.id, username: user.username },
            SECRET,
            { expiresIn: "2h" }
        );

        res.send({ token });
    });
});

/* ---------------- DENÚNCIAS ---------------- */

app.post("/denunciar", auth, (req, res) => {
    const { tipo, local, data, descricao } = req.body;

    db.run(
        "INSERT INTO denuncias (tipo, local, data, descricao) VALUES (?, ?, ?, ?)",
        [tipo, local, data, descricao]
    );

    res.send({ msg: "Denúncia registrada!" });
});

app.get("/stats", (req, res) => {
    db.all("SELECT * FROM denuncias", [], (err, rows) => {
        res.send(rows);
    });
});

app.listen(3000, () => console.log("Servidor rodando http://localhost:3000"));
    document.querySelector("form").addEventListener("submit", (e) => {
    alert("Denúncia enviada com sucesso!");
});
    const denuncias = [
    {
        tipo: "Roubo",
        dataOcorrencia: "2026-03-20"
    },
    {
        tipo: "Furto",
        dataOcorrencia: "2026-04-10"
    },
    {
        tipo: "Vandalismo",
        dataOcorrencia: "2026-04-28"
    }
];
    function atualizarContador() {

    if (denuncias.length === 0) {
        document.getElementById("diasSemOcorrencia").textContent = "∞";
        return;
    }

    const ultimaOcorrencia = denuncias.reduce((maisRecente, atual) => {
        return new Date(atual.dataOcorrencia) >
               new Date(maisRecente.dataOcorrencia)
               ? atual
               : maisRecente;
    });

    const hoje = new Date();

    const ultimaData = new Date(
        ultimaOcorrencia.dataOcorrencia + "T00:00:00"
    );

    const diferenca =
        hoje.getTime() - ultimaData.getTime();

    const dias =
        Math.floor(
            diferenca / (1000 * 60 * 60 * 24)
        );

    document.getElementById("diasSemOcorrencia").textContent = dias;
}

atualizarContador();
    const denuncias = []; // começa vazio

function atualizarContador() {

    // Se não houver ocorrências
    if (denuncias.length === 0) {
        document.getElementById("diasSemOcorrencia").textContent = 0;
        return;
    }

    // Última ocorrência registrada
    const ultimaOcorrencia = denuncias.reduce((maisRecente, atual) => {
        return new Date(atual.dataOcorrencia) >
               new Date(maisRecente.dataOcorrencia)
               ? atual
               : maisRecente;
    });

    const hoje = new Date();
    const ultimaData = new Date(ultimaOcorrencia.dataOcorrencia);

    const diferenca = hoje - ultimaData;

    const dias = Math.floor(
        diferenca / (1000 * 60 * 60 * 24)
    );

    document.getElementById("diasSemOcorrencia").textContent = dias;
}

atualizarContador();
    if (denuncias.length === 0) {
    document.querySelector(".contador-seguranca h2").innerHTML =
    "Nenhuma ocorrência registrada até o momento.";
    return;
}