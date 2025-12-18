import dotenv from 'dotenv';
import jwt from "jsonwebtoken";
import { getDB } from './db/mongo';
import { ObjectId } from 'mongodb';
import { USER_COLLECTION } from './utils';

dotenv.config()

const SECRET = process.env.SECRET;

export const signToken = (userId: string) => {
    if(!SECRET) throw new Error("No existe ningun SECRETO")
    return jwt.sign({ userId }, SECRET!, { expiresIn: "1h" })
};


export const verifyToken = (token: string) => {
    try{
        if(!SECRET) throw new Error("No existe ningun SECRETO")
        return jwt.verify(token, SECRET!) as {userId: string};
    }catch (err){
        return null;
    }
};

export const getUserFromToken = async (token: string) => {
    const payload = verifyToken(token);
    if(!payload) return null;
    const db = getDB();
    return await db.collection(USER_COLLECTION).findOne({
        _id: new ObjectId(payload.userId)
    });

}