import mongoose from "mongoose";

const todoSchema=new mongoose.Schema({

    userID:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:[true,"todo must have on owner"],
    },

    title:{
        type:String,
        required:[true,"Must provide title."],
    },
    isCompleted:{
        type:Boolean,
        default:false,
    },
   
});

const ToDo=mongoose.model("ToDo",todoSchema)


export default ToDo;