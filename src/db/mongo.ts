import { Db, MongoClient } from "mongodb";
import dotenv from "dotenv";
import { dbName } from "../utils"

dotenv.config();

let client: MongoClient;
let database: Db;

export const connectToMongoDB = async (): Promise<void> => {
    try{
        const urlMongo = `mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PASSWORD}@${process.env.CLUSTER}/?appName=${process.env.CLUSTER_NAME}`;
        client = new MongoClient(urlMongo);
        await client.connect();
        database = client.db(dbName);
        console.log("Conectado a mongo");
    }catch (err) {
        console.error("Error al conectar a mongo", err);
        process.exit(1);
    }
}


export const getDB = (): Db => database;
