const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

//mongoDB Connection 

mongoose.connect("mongodb://localhost:27017/notesApp")
.then(()=>console.log("mongoDB Connected"))
.catch(err => console.log(err));

//schema and model
const noteSchema = new mongoose.Schema({
    title:String,
    content:String,
});
const Note = mongoose.model("Note",noteSchema);

//crud Routes

//create
app.post("/notes",async(req,res)=>{
    const note = new Note(req.body);
    await note.save();
    res.json(note);
});

//read

app.get("/notes",async(req,res)=>{
    const notes = await Note.find();
    res.json(notes);
});

//update

app.put("/notes/:id",async(req,res)=>{
const note = await Note.findByIdAndUpdate(req.params.id,req.body,{new:true});
res.json(note);
});

//delete

app.delete("/notes/:id",async(req,res)=>{
    await Note.findByIdAndDelete(req.params.id);
    res.json({message:"Note deleted"});
});

app.listen(5000,()=>console.log("server running on port 5000"));