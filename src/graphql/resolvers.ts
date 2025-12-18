import { IResolvers } from "@graphql-tools/utils";
import { capturarPokemon, liberarPokemon, createUser, validateUser } from "../collections/userCollection";
import { signToken } from "../auth";
import { crearPokemon , getPokemon, getPokemonPorID } from "../collections/pokemonCollection";
import { getOwnedPokemonsPorID } from "../collections/pokemonOwnedCollection";

export const resolvers: IResolvers = {
  Query : {
    pokemons: async (_, {page, size})=>{
        return await getPokemon(page,size);
    },
    pokemon: async(_, {id}) => {
        return await getPokemonPorID(id);
    },
    me: async (_,__,{user}) =>{
        if(!user) throw new Error("No estas logineado");
        return {
            _id: user._id.toString(),
            ...user
        }
    }
  },

  Mutation: {
    startJourney: async (_, { name, password }: { name: string; password: string }) => {
      const userId = await createUser(name, password);
      return signToken(userId);
    },
    login: async (_, { name, password }: { name: string; password: string }) => {
      const user = await validateUser(name, password);
      if (!user) throw new Error("Credenciales inválidas");
      return signToken(user._id.toString());
    },
    createPokemon: async (_, {name, description, height, weight, types}, {user}) => {
        if (!user) throw new Error("Tienes que estar logado para añadir un Pokemon");
        return await crearPokemon(name, description, height, weight, types);
    },
    catchPokemon: async(_, {pokemonId, nickname}, {user}) => {
        if (!user) throw new Error("Tienes que estar logado para añadir ropa");
        return await capturarPokemon(pokemonId, nickname, user._id);
    },
    freePokemon: async(_, {ownedPokemonId}, {user}) => {
        if (!user) throw new Error("Tienes que estar logado para añadir ropa");
        return await liberarPokemon(ownedPokemonId, user._id);
    }
  },

  Trainer : {
    pokemons: async (parent) => {
      return await getOwnedPokemonsPorID(parent.pokemons)
    }
  },

  OwnedPokemon: {
    pokemon: async (parent) => {
      return await getPokemonPorID(parent.pokemon);
    }
  }

};
