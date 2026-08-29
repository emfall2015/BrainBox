const express = require("express");
const router = express.Router();
const connaissanceModele = require('../modele/connaissance.js')
const ollamaModele = require('../modele/ollama.js')

const modele = "qwen2.5:7b";


async function ollama(prompt) {

    try {
        const response = await fetch(
            "http://ollama:11434/api/chat",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: modele,
                    messages: [
                        {
                            role: "user",
                            content: prompt
                        }
                    ],
                    stream: false
                })
            }
        );

        const data = await response.json();

        console.log("Réponse Ollama:");
        console.log(data);

        return data.message.content;


    } catch (error) {

        console.error(error);

        throw error;

    }

}

async function classifierMessage(message) {

    const prompt = `
Classe le message suivant :

${message}

Règles :
- Réponds "QUESTION" si le message demande une information, une explication, une aide, une action ou contient une interrogation.
- Réponds "CONNAISSANCE" si le message apporte une information, une définition, une explication ou un fait qui pourrait être stocké dans une base de connaissances.

Réponds uniquement par un seul mot :
QUESTION ou CONNAISSANCE
`;

    const response = await ollama(prompt); // Function ollama définit en haut 
    
    return response;
}

module.exports = { router, ollama, classifierMessage };







