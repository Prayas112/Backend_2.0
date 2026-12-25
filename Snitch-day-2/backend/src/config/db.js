import { config } from "dotenv";
import config from "../config/config.js"


const  connecttodb = async()=>{
    await mongoose.connect(config.MONGO_URI)
console.log("db connected");

}

export default connecttodb