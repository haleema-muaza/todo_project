import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    iscompleted: {
        type: Boolean,
        default: false
    }
});

const Todos = mongoose.model("Todos", todoSchema);

export default Todos;