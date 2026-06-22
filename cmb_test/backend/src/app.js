//creating server

const express = require('express');
const noteModel = require("./models/note.model")


const app = express()
app.use(express.json())  //(middleware)parse the raw json to javascript object  without it post object is undefined


//creating notes

// const notes = [];

// app.post('/notes', (req, res)=>{
//     notes.push(req.body)
//     res.status(201).json({
//         message:"note created successfully"
//     })
// })

// app.get('/notes', (req, res) => {
//     res.status(200).json({
//         message: "notes fetched successfully",
//         notes: notes
//     })
// })

// app.delete('/notes/:index', (req, res) => {         //:index gives a dynamic property to the parameter
//     const index = req.params.index          //read the dynamic value 
//     delete notes[index]
//     res.status(200).json({
//         message: "note deleted successfully"
//     })

// })

//patch



//................//
//mongodb database

//GET POST PATCH DELETE

// app.post("/notes", async (req, res) =>{
//     const data = req.body
//     await noteModel.create({
//         title: data.title,
//         description: data.description,
//     })

//     res.status(201).json({
//         message: "note created",
//     })
// })

// app.get("/notes", async (req, res) => {
//     const notes = await noteModel.find({   //returns array of object found
//         title: "test title"
//     })

//     const notes2 = await noteModel.findOne({  //return one single object  both recieve null when not found
//         title:"test title"
//     })
// })

// app.delete("/notes/:id", async(req, res)=> {
//     const id = req.params.id
//     await noteModel.delete({
//         _id: id  //id is stored as _id in database
//     })
// })

// app.patch("/notes/:id", async (req, res)=> {
//     const id = req.params.id
//     const description = req.params.description

//     await noteModel.findOneAndUpdate({_id : id},{description: description})  //({how to find},{what to change})
// })




module.exports = app