const { connectDB, getDB } = require("../config/connexionBdd");
const { ObjectId } = require("mongodb");


async function ajouterAction(action) {
  try {
     await connectDB();

    const db = getDB();
  
    const collection = db.collection("chat_pending_actions");

    const result = await collection.insertOne(action);

    console.log("Chat Pending créé :", result.insertedId);

  } catch (error) {
        return error;
    }
}
async function rechercherAction(userId) {
      try { 
        await connectDB();
    const db = getDB();
    const collection = db.collection("chat_pending_actions");
    const action = await collection.findOne({
    userId: userId,
    actionType:"ADD_KNOWLEDGE",
    status: "PENDING"
});
return action;
} catch (error) {
        return error;
    }
}

// Supprimer Chat Pending Actions
async function remove(id) {
    try {
        await connectDB();
        const db = getDB();

        const result = await db
            .collection("chat_pending_actions")
            .deleteOne({ _id: new ObjectId(id) });

       
    } catch (error) {
        return error;
    }
}


module.exports = { ajouterAction, rechercherAction,remove};