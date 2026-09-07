const express = require("express");

const app = express();
const cors = require('cors');

app.use(express.json()); // permet à Express de comprende les données JSON envoyé dans le req.body
app.use(cors());  // permet au backend et au frontEnd de communiquer meme s'il se sont sur deux origines différentes

// utiliser des serveurs dns publiques pour corriger les résolutions dns par défaut.
require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);

const knowledgeRoutes = require('./routes/connaissance.js');
app.use('/knowledge', knowledgeRoutes); // prefix coonaissances



app.listen(3000, () => {
    console.log("Serveur démarré sur le port 3000");
});