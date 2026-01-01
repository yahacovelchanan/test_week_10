import { insertMessage } from '../dal/messagesD.js'

export async function addMessage(req,res){
    try{
        const new_date=new Date()
    const new_message={
        username:req.body.username,
        cipher_type:req.body.cipher_type,
        encrypted_text:req.body.encrypted_text,
        inserted_at:`${new_date.getDate()}/${new_date.getMonth()+1}/${new_date.getFullYear()}`
    }
    const insert=await insertMessage(new_message.username,new_message.cipher_type,new_message.encrypted_text,new_message.inserted_at)
    return res.json(insert)}catch{
        res.console.error();
        
    }
}