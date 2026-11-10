const { MongoClient } = require('mongodb');

const uri = process.env.MONGO_URI || "mongodb+srv://<usuario>:<password>@cluster.mongodb.net/?retryWrites=true&w=majority";
const client = new MongoClient(uri);
let dbInstance;


async function conectarDB() {
  try {
    await client.connect();
    dbInstance = client.db('mi_base_de_datos');
    console.log('Conexión exitosa a MongoDB Atlas');
  } catch (error) {
    console.error('Error al conectar a MongoDB:', error.message);
    process.exit(1);
  }
}

function getDb() {
  if (!dbInstance) {
    throw new Error('La base de datos no está inicializada. Llama primero a connectDB().');
  }
  return dbInstance;
}

module.exports = { conectarDB, getDb, client };