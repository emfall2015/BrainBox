
const { connectDB, getDB } = require("../config/connexionBdd");
const { ObjectId } = require("mongodb");



// Contruire le contexte 
function construireContexte(knowledge) {

    const contexte = knowledge.map(doc => `Titre : ${doc.titre}
    Contenu : ${doc.contenu}`).join("\n\n-----------------\n\n");
    return contexte;
}


module.exports = {
    construireContexte
};