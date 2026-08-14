const mongooose = require("mongoose");

const notesSchema = new mongooose.Schema({
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    }}, {
        timestamps: true,
})

const Note  = mongooose.model("Note", notesSchema);

module.exports = Note;
