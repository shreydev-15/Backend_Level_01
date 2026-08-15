const taskSchema = require('../models/task.models.js')

const createtask = async (req,res)=>{
    try{
        const {title, description, priority, completed, duedate } = req.body
    
    if(!title || !description){
       return res.status(500).json({
            message: "Title and description are required",

        })
    }
    const task = await taskSchema.create({title, description, priority, completed, duedate})
    res.status(200).json({
        message: "Task created succussfully",
        task
    })
    }catch(error){
        res.status(500).json({
            message: "Error caught", error: error.message
        })
    }

}

const getalltask = async (req, res) => {
    try {
        const filter = {}
        if(req.query.completed !== undefined) {
            filter.completed = req.query.completed === 'true';
        }
        if(req.query.priority) {
            filter.priority = req.query.priority;
        }

        const tasks = await taskSchema.find(filter);
        res.status(200).json({
            message: "Tasks fetched successfully",
            tasks
        });
        if (tasks.length === 0) {
            res.status(404).json({
                message: "No tasks found"
            });
        }

    } catch (error) {
        res.status(500).json({
            message: "Error fetching tasks",
            error: error.message
        });
    }
};

const gettaskbyid = async (req,res)=>{
    try{
         const taskID = await taskSchema.findById(req.params.id)
    if(!taskID){
        return res.status(404).json({
            message: "Task not found"
        })
    }
    res.status(200).json({
        message: "Task fetched successfully",
        taskID
    })
    }catch(error){
        res.status(500).json({
            message: "Error fetching task",
            error: error.message
        })
    }

}

const updatetask = async (req,res)=>{
    try{
        const taskID = await taskSchema.findByIdAndUpdate(req.params.id, req.body, {new: true})
    if(!taskID){
        return res.status(404).json({
            message: "Task not found"
        })
    }
    res.status(200).json({
        message: "Task updated successfully",
        taskID
    })
    }catch(error){
        res.status(500).json({
            message: "Error updating task",
            error: error.message
        })
    }
}

const deletetask = async (req,res)=>{
    try{
        const taskID = await taskSchema.findByIdAndDelete(req.params.id)
        if(!taskID){
            return res.status(404).json({
                message: "Task not found"
            })
        }
        res.status(200).json({
            message: "Task deleted successfully",
            taskID
        })
    }catch(error){
        res.status(500).json({
            message: "Error deleting task",
            error: error.message
        })
    }
}

module.exports = {
    createtask,
    getalltask,
    gettaskbyid,
    updatetask,
    deletetask
}