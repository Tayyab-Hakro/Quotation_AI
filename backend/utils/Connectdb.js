import mongoose from "mongoose"


export const  Connecttodb = async () =>{
    try {
        await mongoose.connect(process.env.MongodbURL )
       console.log("Mongodb is connected")
        
    } catch (error) {
            console.log(error)
    }
}