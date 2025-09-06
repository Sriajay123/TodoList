import mongoose from "mongoose";


export let dbConfig=async() =>{
   await mongoose.connect(process.env.CONNECTION_URL)
   .then(()=>console.log("connected to db"))
}
