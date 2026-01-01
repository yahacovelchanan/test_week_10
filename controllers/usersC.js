import { insertUser, selectUser } from '../dal/usersD.js'
import { validbody } from '../services/usersS.js'

export async function addUser(req,res){
    try{
    const new_date=new Date()
    const new_user={
        username:String(req.body.username),
        password:String(req.body.password),
        encryptedMessagesCount:Number(0),
        createdAt:`${new_date.getDate()}/${new_date.getMonth()+1}/${new_date.getFullYear()}`
    }
    const Vstring=await validbody(new_user)
    if(Vstring===true){
        const insert=await insertUser(new_user)
        res.json(insert)
        }else{
        res.json("the username or password not string")
    }}catch{
        res.console.error();
        
    }
}

export async function getUserById(req,res){
    try{
        const resulte_serch=await selectUser(req.headers.id,req.headers.username)
    return res.json({resulte_serch})}
    catch{
        res.console.error(error);
        
    }
}
