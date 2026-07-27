const express = require("express");
const router = express.Router();
const connaissanceModele = require('../modele/connaissance.js')
const ollamaModele = require('../modele/ollama.js')
const ollamaRoute = require('../routes/ollama.js')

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
        .replace(/[^\w\s]/gi, "")
        .split(" ");


    return words.filter(word =>
        word.length > 2
    );

}
// route pour poser une question 
router.post("/assistant", async (req, res) => {

    const question = req.body.question;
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

});


// Test llama3.2
/*router.post("/test-ollama", async (req, res) => {
  try {

    const response = await fetch(
      "http://ollama:11434/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama3.1:8b",
          messages: [
            {
              role: "user",
              content: "Nodemon est un outil Node.js qui redémarre automatiquement une application"
            }
          ],
          stream: false
        })
      }
    );

    const data = await response.json();

    console.log("Réponse Ollama complète :");
    console.log(data);

    res.json(data);
    //console.log(data.message.content);

    res.json({
      answer: data.message.content
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});
*/
module.exports = router;







