import { Collection, ObjectId } from "mongodb";
import { getDB } from "../db/mongo"
import { OWNED_POKEMON_COLLECTION } from "../utils";

export const crearOwnedPokemon = async (pokemon: string, nickname: string) => {
    const db = getDB();
    const attack:number = Math.floor(Math.random() * (100 - 1) + 1);
    const defense:number = Math.floor(Math.random() * (100 - 1) + 1);
    const speed:number = Math.floor(Math.random() * (100 - 1) + 1);
    const special:number = Math.floor(Math.random() * (100 - 1) + 1);
    const level:number = Math.floor(Math.random() * (100 - 1) + 1);
    const result = await db.collection(OWNED_POKEMON_COLLECTION).insertOne(
        {pokemon, nickname, attack, defense, speed, special, level}
    );
    return result.insertedId.toString();
}

export const getOwnedPokemonPorID = async (id: string) => {
    const db = getDB();
    return await db.collection(OWNED_POKEMON_COLLECTION).findOne({_id: new ObjectId(id)})
}

export const getOwnedPokemonsPorID = async (ids: Array<string>) => {
    const db = getDB();
    const idsParaMongo = ids.map(x => new ObjectId(x));
    return db.collection(OWNED_POKEMON_COLLECTION).find({
        _id: {$in:idsParaMongo}
    }).toArray();
}
