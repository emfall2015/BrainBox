
const { connectDB, getDB } = require("../config/connexionBdd");
const { ObjectId } = require("mongodb");



// Contruire le contexte 
// Transformer les connaissances en texte qui va etre envoyer à LLM
function construireContexte(knowledge) {

    const contexte = knowledge.map(doc => `Titre : ${doc.titre}
    Contenu : ${doc.contenu}`).join("\n\n-----------------\n\n"); 
    return contexte;
}


module.exports = {
    construireContexte
};