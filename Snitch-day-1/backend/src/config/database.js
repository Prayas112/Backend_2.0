import mongoose from "mongoose"
import config from "./config.js"




 const connectedtodb = async ()=>{
  
    await mongoose.connect(config.MONGO_URI)
    console.log("mongodb connected");
    
   
}

export default connectedtodb