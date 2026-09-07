
const { connectDB, getDB } = require("../config/connexionBdd");
const { ObjectId } = require("mongodb");

// Lire toutes les connaissances 
async function displayAllConnaissance(callback) {
    await connectDB();

    const db = getDB();

    const connaissances = await db
        .collection("connaissance")
        .find()
        .toArray();
    if (connaissances.length > 0) {
        return callback(null, connaissances);
    }
    return callback(null, null);
}

// Lire une connaissance par ID
async function getById(id, callback) {
    try {
        await connectDB();
        const db = getDB();

        const connaissance = await db
            .collection("connaissance")
            .findOne({ _id: new ObjectId(id) });
        callback(null, connaissance);
    } catch (error) {
        callback(error, null);
    }
}

// Ajouter une connaissance
async function create(data, callback) {
    try {
        await connectDB();
        const db = getDB();

        data.dateCreation = new Date();

        const result = await db
            .collection("connaissance")
            .insertOne(data);

        callback(null, result);
    } catch (error) {
        callback(error, null);
    }
}

// Modifier une connaissance
async function update(id, data, callback) {
    try {
        await connectDB();
        const db = getDB();

        delete data._id;

        const result = await db
            .collection("connaissance")
            .updateOne(
                { _id: new ObjectId(id) },
                { $set: data }
            );

        callback(null, result);
    } catch (error) {
        callback(error, null);
    }
}

// Supprimer une connaissance
async function remove(id, callback) {
    try {
        await connectDB();
        const db = getDB();

        const result = await db
            .collection("connaissance")
            .deleteOne({ _id: new ObjectId(id) });

        callback(null, result);
    } catch (error) {
        callback(error, null);
    }
}

// Recherche de Tags 
async function chercherTags(tags) {
    await connectDB();

    const db = getDB();

    const knowledge = await db
        .collection("connaissance")
        .find({
            tags: {
                $in: tags.map(tag => new RegExp(`^${tag}$`, "i")) // "i" : insensible à la casse
                // ^ et $ correspondance exacte
            }
        })
        .toArray();

    return knowledge;
}


module.exports = {
    displayAllConnaissance, getById, create, update, remove, chercherTags
};