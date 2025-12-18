import { ApolloServer } from "apollo-server";
import { connectToMongoDB } from "./db/mongo"
import { typeDefs } from "./graphql/schema";
import { resolvers } from "./graphql/resolvers";
import { getUserFromToken } from "./auth";

const start = async () => {
  await connectToMongoDB();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: async ({ req }) => {
      const authHeader = req.headers.authorization || "";
      const user = authHeader ? await getUserFromToken(authHeader as string) : null;
      return { user };
    },
  });

  await server.listen({ port: 4000 });
  console.log("GLQ en el puerto 4000");
};



start().catch(err=>console.error("Error: ", err));