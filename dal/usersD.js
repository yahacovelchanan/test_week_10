import {connect} from '../db/mongoDB.js'
import { ObjectId } from 'mongodb';
const db=await connect()

export async function insertUser(new_user){
    try{
        const inserts=await db.collection("users").insertOne(new_user)
        return inserts
    }catch{
                    console.error(error);
                }}

export async function selectUser(id,username){
     try{
    const user=await db.collection("users").find({_id:new ObjectId(id)},{username:username}).toArray()
    console.log(user)
    return user}
     catch{
        console.error(error);
                }}
        