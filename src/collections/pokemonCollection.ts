import { Collection, ObjectId } from "mongodb";
import { getDB } from "../db/mongo"
import { POKEMON_COLLECTION } from "../utils";

export const getPokemon = async (page?: number, size?: number) =>{
    const db = getDB();
    page = page || 1;
    size = size || 10;
    return await db.collection(POKEMON_COLLECTION).find().skip((page-1)*size).limit(size).toArray();
}

export const getPokemonPorID = async (id: string) => {
    const db = getDB();
    return await db.collection(POKEMON_COLLECTION).findOne({_id: new ObjectId(id)})
}

export const crearPokemon = async (name: string, description: string, height: number, weight: number, types: string[]) => {
    const db = getDB();
    const result = await db.collection(POKEMON_COLLECTION).insertOne({name, description, height, weight, types});
    return await getPokemonPorID(result.insertedId.toString());
}

export const getPokemonsFromID = async (ids: Array<string>) => {
    const db = getDB();
    const idsParaMongo = ids.map(x => new ObjectId(x));
    return db.collection(POKEMON_COLLECTION).find({
        _id: {$in:idsParaMongo}
    }).toArray();
}