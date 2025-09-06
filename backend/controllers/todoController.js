import ToDo from "../models/todoModel.js"
import { createError } from "../utils/error.js"


export async function getAllTodos(req, res, next) {
    const todos = await ToDo.find({ userID: req.user.id })
    res.status(200).send(todos)
}
export async function getTodo(req, res, next) {


    try {
        const todo = await ToDo.findById(req.params.id)
        if (!todo) {
            return next(createError(404, "ToDo not found"))
        }
        if (todo.userID.toString() !== req.user.id) {
            return next(createError(404, "Not authorized"))
        }

        res.status(200).send(todo)
    }
    catch (error) {
       next(createError(404, "ToDo not found"))
    }
}

export async function createTodo(req, res, next) {
    if (!req.body || !req.body.title) {
        return next(createError(404, "Title is required"))
    }
    const newTodo = new ToDo({ title: req.body.title, userID: req.user.id })
    await newTodo.save()
    res.status(201).json(newTodo)

}
export async function updateTodo(req, res, next) {
   const id=req.params.id;
   console.log(id);
   
   if(!req.body){
    return next(createError(404,"Missing fields!!"))
   }
   try {
     const todo =await ToDo.findById(id)
     if(todo.userID.toString()!== req.user.id){
        return next(createError(404,"Not authorized"))
     }
     todo.title=req.body.title || todo.title;
     if(req.body.isCompleted!== undefined){
        todo.isCompleted=req.body.isCompleted;
     }
     await todo.save();
     res.status(200).json({message:"Todo updated"})
   } catch (error) {
     return next(createError(404,"Todo not found"))
    
   }
}
export async function deleteTodo(req, res, next) {
    try {
        const todo=await ToDo.deleteOne({
            _id:req.params.id,
            userID:req.user.id
        })
        if(!todo.deletedCount)return next(createError(400,"Todo not found"))
          res.status(200).json({message:"todo deleted "}) 
    } catch (error) {
        return next(createError(400,"Todo not found"))
    }
}
