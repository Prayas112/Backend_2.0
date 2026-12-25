import mongoose from "mongoose";
import { type } from "node:os";


const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  contact: { type: String, required: false },
  password:{type:String, required: true},
  fullname: {type: String, required:true},
  role:{
    type: String,
    enum:["seller", "buyer"],
    default:"buyer"
  }
});

const userModel = mongoose.model("user", userSchema)

export default userModel