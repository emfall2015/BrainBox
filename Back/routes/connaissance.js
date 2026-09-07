const express = require("express");
const router = express.Router();
const connaissanceModele = require('../modele/connaissance.js')
const ollamaModele = require('../modele/ollama.js')
const ollamaRoute = require('../routes/ollama.js')
const chatPendingActionsModele = require('../modele/chatPendingActions.js')

// GET /knowledge
// GET /knowledge/:id
// POST /knowledge
// PUT /knowledge/:id
// DELETE /knowledge/:id

// Get knowledge

router.get("/", (req, res) => {

    connaissanceModele.displayAllConnaissance((err, connaissances) => {
        if (err) {
            return res.status(500).json({
                success: false,
                error: err.message
            });
        }
        return res.status(200).json({
            connaissances: connaissances
        });
    });
});

// GET /knowledge/:id
router.get("/:id", (req, res) => {
    connaissanceModele.getById(req.params.id, (err, connaissance) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (!connaissance) {
            return res.status(404).json({
                success: false,
                message: "Connaissance introuvable"
            });
        }

        return res.status(200).json({
            success: true,
            connaissance
        });

    });

});


// POST /knowledge
router.post("/", (req, res) => {

    connaissanceModele.create(req.body, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        return res.status(201).json({
            success: true,
            message: "Connaissance ajoutée avec succés",
            result
        });

    });

});


// PUT /knowledge/:id
router.put("/:id", (req, res) => {

    connaissanceModele.update(req.params.id, req.body, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        return res.status(200).json({
            success: true,
            message: "Connaissance modifiée",
            result
        });

    });

});


// DELETE /knowledge/:id
router.delete("/:id", (req, res) => {

    connaissanceModele.remove(req.params.id, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        return res.status(200).json({
            success: true,
            message: "Connaissance supprimée",
            result
        });

    });

});

// Recuperer les mots dans une question 
function extractKeywords(question) {

    const words = question
        .toLowerCase()
        .replace(/[^\w\s]/gi, "") // enléve espace caractéres spéciaux . ?
        .split(" ");


    return words.filter(word =>
        word.length > 2
    );

}
// route pour poser une question 
/*
router.post("/assistant", async (req, res) => {

    const userId = "user123";
    const question = req.body.question;

    const chatPendingActions = await chatPendingActionsModele.rechercherAction(userId);
    if(chatPendingActions){
        if(question == 'oui'){
            // enregistrer connaissance 
        await connaissanceModele.create(chatPendingActions.payload, callback);
        // Supprimer chat Pending Actions 
        chatPendingActionsModele.remove(chatPendingActions._id);
         res.status(200).json({
            "reponse": "Connaissance ajoutée avec succés"
        });
        }
        else if(question == 'non')
        {  // Supprimer chat Pending Actions 
            chatPendingActionsModele.remove(chatPendingActions._id);
             res.status(200).json({
            "reponse": "Connaissance non ajoutée"
        });
        }
        else{
            res.status(200).json({
            "reponse": " Merci de répondre par OUI/NON"
        });
        }
    }
    

    const classification = await ollamaRoute.classifierMessage(question);
    console.log("Classification", classification);

    if (classification == 'QUESTION') {
        const tags = extractKeywords(question);
        const result = await connaissanceModele.chercherTags(tags);
        const contexte = ollamaModele.construireContexte(result);
        // Prompt pour obliger à IA de répondre dans notre contexte
        const prompt = `Tu es un assistant technique.
    Réponds uniquement avec les informations suivantes.
    ${contexte}
    Question :
    ${question}`;

        const content = await ollamaRoute.ollama(prompt);
        res.status(200).json({
            "reponse": content
        });

    }

    else if (classification == 'CONNAISSANCE') {
        const prompt = `
        Transforme cette information en document de base de connaissances MongoDB.

        Information :
        ${question}

        Répond uniquement avec un JSON compatible avec MongoDB.

        Schéma obligatoire :
        {
        "titre": string,
        "contenu": string,
        "categorie": string,
        "tags": string[],
        "dateCreation" : ${new Date(Date.now())}
        }

        Contraintes :
        - Pas de Markdown.
        - Pas d'explication.
        - Pas de commentaire.
        - Pas de champ supplémentaire.
        - Envoie un objet JSON, Pas de chaine
        `;
        const content = await ollamaRoute.ollama(prompt);
        const connaissance = JSON.parse(content);



        const action = {
            userId: "user123",
            actionType: "ADD_KNOWLEDGE",
            status: "PENDING",
            payload: connaissance,
            createdAt: new Date(Date.now()),
            expiresAt: new Date(Date.now() + 10 * 60 * 1000) // +10 minutes
        };

        await chatPendingActionsModele.ajouterAction(action);
        res.status(200).json({
            "reponse": "Votre message semble etre une connaissance,Voulez vous qu'on l'ajoute à la base de connaissance ? Oui ou Non",
            "Connaissance": connaissance
        });

    }

    else {
        res.status(200).json({
            "reponse": "Je n'ai pas réussi à comprendre votre demande. Pouvez-vous la reformuler ?"
        });
    }

});
*/

 async function traiterActionEnAttente(userId, question){


    // ===================================================
    // Vérifie si une action est en attente
    // ===================================================
    const reponse = question.toLowerCase();
    const pendingAction = await chatPendingActionsModele.rechercherAction(userId);

    if (pendingAction) {

        console.log("reponse----------------", reponse);
        if (reponse == "oui") {
            await chatPendingActionsModele.remove(pendingAction._id);
            const ajout = await connaissanceModele.create(pendingAction.payload);

            return {
    success: true,
    status: 201,
    reponse:
        "Connaissance ajoutée avec succès !\n\n" +
        "Titre : " + pendingAction.payload.titre + "\n\n" +
        "Contenu : " + pendingAction.payload.contenu + "\n\n" +
        "Catégorie : " + pendingAction.payload.categorie + "\n\n" +
        "Tags : " + pendingAction.payload.tags.join(", ") + "\n\n" +
        "Date de création : " + pendingAction.payload.dateCreation
};

}   
      

        if (reponse == "non") {

            await chatPendingActionsModele.remove(pendingAction._id);

            return {
                success: true,
                status: 201,
                reponse: "D'accord, la connaissance n'a pas été enregistrée."
            };

        }

        return {
              success: true,
              status: 201,
              reponse: "Merci de répondre uniquement par Oui ou Non."
        };

    }
}


router.post("/assistant", async (req, res) => {

    try {

        const userId = "user123";
        const question = req.body.question.trim();

    const resultat =    await traiterActionEnAttente(userId, question);
    return res.status(resultat.status).json(resultat);

        // ===================================================
        // Classification du message
        // ===================================================

        const classification = await ollamaRoute.classifierMessage(question);
        console.log("question", question)
        console.log("Classification :", classification);

        // ===================================================
        // QUESTION
        // ===================================================

        if (classification === "QUESTION") {

            const tags = extractKeywords(question);

            const result = await connaissanceModele.chercherTags(tags);

            const contexte = ollamaModele.construireContexte(result);

            const prompt = `
Tu es un assistant technique.

Réponds uniquement avec les informations suivantes.

${contexte}

Question :
${question}
`;

            const content = await ollamaRoute.ollama(prompt);

            return res.status(200).json({
                reponse: content
            });

        }

        // ===================================================
        // CONNAISSANCE
        // ===================================================

        if (classification === "CONNAISSANCE") {

            const prompt = `
Transforme cette information en document de base de connaissances.

Information :
${question}

Répond uniquement avec un objet JSON valide.

Schéma :

{
    "titre": "string",
    "contenu": "string",
    "categorie": "string",
    "tags": ["string"]
}

Contraintes :

- Pas de Markdown.
- Pas d'explication.
- Pas de commentaire.
- Pas de texte avant ou après le JSON.
- Pas de ISODate().
- Pas de Date.now().
- Retourne uniquement un objet JSON.
`;

            const content = await ollamaRoute.ollama(prompt);

            let connaissance;

            try {

                connaissance = JSON.parse(content);

            } catch (err) {

                console.error(content);

                return res.status(500).json({
                    reponse: "Impossible d'interpréter la réponse de l'assistant."
                });

            }

            connaissance.dateCreation = new Date();

            const action = {

                userId,

                actionType: "ADD_KNOWLEDGE",

                status: "PENDING",

                payload: connaissance,

                createdAt: new Date(),

                expiresAt: new Date(Date.now() + 10 * 60 * 1000) // 10 minutes

            };

            await chatPendingActionsModele.ajouterAction(action);

            return res.status(200).json({

                reponse: "Votre message semble être une nouvelle connaissance. Voulez-vous l'ajouter à la base de connaissances ? (Oui / Non)",

                connaissance

            });

        }

        // ===================================================
        // AUTRE
        // ===================================================

        return res.status(200).json({
            reponse: "Je n'ai pas réussi à comprendre votre demande. Pouvez-vous la reformuler ?"
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            reponse: "Une erreur est survenue lors du traitement de votre demande."
        });

    }

});

// route pour classifier le message 
router.post("/classification", async (req, res) => {

    const message = req.body.message;
    const content = await ollamaRoute.classifierMessage(message);
    res.status(200).json({
        "reponse": content
    });

});

module.exports = router;







