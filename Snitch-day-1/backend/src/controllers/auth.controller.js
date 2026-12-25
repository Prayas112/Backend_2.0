import userModel from "../models/user.model";
import jwt from "jsonwebtoken"
import config from "../config/config.js"


const token = jwt.sign({
    id:user._id
},config.JWT_SECRET)


export const register = async (req, res)=>{
    const {email, contact, password, fullname} = req.body

    try{
     existinguser: await userModel.findOne({
        $or:[
            {eamil},
            {contact}
        ]
     })
        if (existingUser) {
          return res
            .status(400)
            .json({
              message: "User with this email or contact already exists",
            });
        }

        const user = await userModel.create({

            email,
            contact,
            password,
            fullname,
           
        })
        }
    
    catch(err){
        console.log(err);
        
    }
}