const express = require("express");
const router = express.Router();
const connaissanceModele = require('../modele/connaissance.js')
const ollamaModele = require('../modele/ollama.js')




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
                    model: "qwen2.5:7b",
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


module.exports = { router, ollama };







