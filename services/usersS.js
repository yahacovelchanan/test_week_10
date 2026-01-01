import {} from '../dal/usersD.js'

export async function validbody(data){
    try{
        if(data.username&&
        data.password
    ){
        return true
    }else{
        return false
    }}catch{
        console.error()
    }
}