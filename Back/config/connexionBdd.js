require("dotenv").config();

const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGO_URI);

let db;

async function connectDB() {
    await client.connect();
    db = client.db(process.env.MONGO_DB);
    console.log("MongoDB connecté !");
}

function getDB() {
    return db;
}

module.exports = {
    connectDB,
    getDB
};