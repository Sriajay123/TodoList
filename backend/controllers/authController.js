import { createError } from "../utils/error.js";

import User from "../models/userModel.js";
import bcrypt from  "bcrypt"
import jwt from "jsonwebtoken"
export async function register(req,res,next) {
  let {name,email,password}=req.body;
 
  
   if(!email || !password ||!name){
     return next(createError(400,"Missing fields"))
   }

   const alreadyRegistered=await User.exists({email:email})
   if(alreadyRegistered) return next(createError(400,"user already exists"))
  //  res.send("register route")
   const salt=await bcrypt.genSalt(10)
   password=await bcrypt.hash(password,salt)
   const newUser=new User({name,email,password})
   await newUser.save()
   res.send(newUser)

}
export async function login(req,res,next) {
   
  let{email,password}=req.body;
   if(!email || !password ){
     return next(createError(400,"Missing fields"))
   }
   const user=await User.findOne({email:email})
   if(!user) return next(createError(400,"Invalid Credentials"))
   const isPasswordCorrect=await bcrypt.compare(password,user.password) 
   if(!isPasswordCorrect)
    return next(createError(400,"Invalid Credentials"))
   const token= jwt.sign(
      {id:user._id},
      process.env.JWT_SECRET);
     console.log(token);
   
     res.cookie("access_token",token,{httpOnly:true,secure:process.env.NODE_ENV === "production"})
     .status(200).json("user logged in ")


      

}
export async function logout(req,res,next) {
   res.clearCookie("access_token",{
    httpOnly:true,
    secure:process.env.NODE_ENV==="production"})
    .status(200)
    .json({message:"LoggedOutSuccessfully"})
}