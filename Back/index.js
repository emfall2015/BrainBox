const express = require("express");

const app = express();
const cors = require('cors');

app.use(express.json());
app.use(cors());

require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);

const knowledgeRoutes = require('./routes/connaissance.js');
app.use('/knowledge', knowledgeRoutes); // prefix coonaissances




app.listen(3000, () => {
    console.log("Serveur démarré sur le port 3000");
});