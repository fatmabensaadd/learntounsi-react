// server.js
const express = require("express");
const path = require("path");
const app = express();

// 🟦 Pour lire les données JSON entrantes (nécessaire pour le webhook)
app.use(express.json());

// 🟩 Important pour Ngrok (évite l’avertissement dans le navigateur)
app.use((req, res, next) => {
  res.setHeader("ngrok-skip-browser-warning", "true");
  next();
});

// 🟥 WEBHOOK PAYMEE
app.post("/webhook", (req, res) => {
  console.log("📩 WEBHOOK PAYMEE REÇU :");
  console.log(req.body);

  res.status(200).send("Webhook OK");
});

// 🌐 Servir le build React
app.use(express.static(path.join(__dirname, "build")));

// SPA
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

// 🚀 Lancer le serveur sur port 5000
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur Node lancé sur http://localhost:${PORT}`);
  console.log("🔗 Webhook URL : /webhook");
});
