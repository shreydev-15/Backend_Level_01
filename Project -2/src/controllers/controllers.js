const noteSchema = require('../models/notes.models');

//create a new note
const createnote = async (req,res)=>{
    try{
        const {title, content} = req.body;
        if(!title || !content){
            return res.status(400).json({message: "Title and content are required"});
        }
        const note = await noteSchema.create({title, content});
        res.status(201).json({message: "Note created successfully", note});
    } catch (error) {
        res.status(500).json({message: "Error creating note", error: error.message});
    }
}

//get all notes
const getAllNotes = async (req,res)=>{
    try{
        const notes = await noteSchema.find();
        res.status(200).json({message: "Notes retrieved successfully", notes});
    } catch (error) {
        res.status(500).json({message: "Error retrieving notes", error: error.message});
    }
}

//get a single note by id
const getNoteById = async (req,res)=>{
    try{
        const note = await noteSchema.findById(req.params.id);
        if(!note){
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json({message: "Note retrieved successfully", note});
    } catch (error) {
        res.status(500).json({message: "Error retrieving note", error: error.message});
    }
}

//update a note by id
const updateNoteById = async (req,res)=>{
    try{
        const {title, content} = req.body;
        const note = await noteSchema.findByIdAndUpdate(req.params.id, {title, content}, {new: true});
        if(!note){
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json({message: "Note updated successfully", note});
    } catch (error) {
        res.status(500).json({message: "Error updating note", error: error.message});
    }
}

//delete a note by id
const deleteNoteById = async (req,res)=>{
    try{
        const note = await noteSchema.findByIdAndDelete(req.params.id);
        if(!note){
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json({message: "Note deleted successfully", note});
    } catch (error) {
        res.status(500).json({message: "Error deleting note", error: error.message});
    }
}

module.exports = {
    createnote,
    getAllNotes,
    getNoteById,
    updateNoteById,
    deleteNoteById
}