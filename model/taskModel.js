const mongoose =require ("mongoose")
const taskSchema=mongoose.Schema({

    task:
    {
        type: String,
        required: true
    }
})

module.export = mongoose.model("taskSchema","task") 