import { MongoClient } from 'mongodb';

const client = new MongoClient("mongodb+srv://a24310112_db_user:<db_password>@clusterceti.lekgoi0.mongodb.net/");

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("Conexión con MongoDB exitosa!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}

module.exports = { connectToMongoDB, disconnectFromMongoDB };