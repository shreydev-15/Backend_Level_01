const mongoose = require('mongoose')

const taskschema = new mongoose.Schema({
    title : {
        type: String,
        required : [true]
    },
    description : {
        type: String,
        required : [true]
    },
    priority : {
        type: String,
        enum : ['low','medium','high'],
        default: 'medium'
    },
    completed : {
        type : Boolean,
        default : false
    },
    duedate : {
        type : Date
    }
}, {
    timestamps : true,
})

module.exports = mongoose.model('Task', taskschema)