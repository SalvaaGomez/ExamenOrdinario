import { getDB } from "../db/mongo";
import bcrypt from "bcryptjs";
import { USER_COLLECTION, OWNED_POKEMON_COLLECTION } from "../utils";
import { ObjectId } from "mongodb";
import { getPokemonPorID } from "./pokemonCollection";
import { crearOwnedPokemon, getOwnedPokemonPorID } from "./pokemonOwnedCollection";

export const createUser = async (name: string, password: string) => {
    const db = getDB();
    const password_encriptada = await bcrypt.hash(password, 10);
    // const persona = personas.find(elem => elem.id == id);??????????????????'
    // AÑADIR COMPROBACIÓN NAME REPETIDO?
    const result = await db.collection(USER_COLLECTION).insertOne({
        name,
        password: password_encriptada,
        pokemons: []
    });
    
    return result.insertedId.toString();
}

export const validateUser = async (name: string, password: string) => {
    const db = getDB();
    const user = await db.collection(USER_COLLECTION).findOne({name});
    if(!user) return null;

    const comparar_password = await bcrypt.compare(password, user.password);
    if(!comparar_password) return null;
    return user;
};


export const capturarPokemon = async (pokemonId: string, nickname: string, userId: string) => {
    const db = getDB();
    const Pokemon = await getPokemonPorID(pokemonId);
    if(!Pokemon) throw new Error("No existe ese Pokemon");
    const ownedPokemonId = await crearOwnedPokemon(pokemonId, nickname);
    await db.collection(USER_COLLECTION).updateOne({_id: new ObjectId(userId)},{
        $addToSet: {pokemons: ownedPokemonId}
    });
    return await getOwnedPokemonPorID(ownedPokemonId);
}

export const liberarPokemon = async (ownedPokemonId: string, userId: string) => {
    const db = getDB();
    const user = await db.collection(USER_COLLECTION).findOne({_id: new ObjectId(userId)})
    if(!user) throw new Error("No existes");
    const pokemons: string[] = user.pokemons;
    const p = pokemons.filter((pokemon)=>pokemon!=ownedPokemonId)
    await db.collection(USER_COLLECTION).updateOne({_id: new ObjectId(userId)},{
        $set: {pokemons: p}
    });
    
    return await db.collection(USER_COLLECTION).findOne({_id: new ObjectId(userId)});
}