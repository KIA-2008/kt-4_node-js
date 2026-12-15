import mongoose from "mongoose";

const filmSchema = new mongoose.Schema({
    title:{
        type:String,
        required: true,
        trim: true
    },
    description:{
        type:String,
        required: true,
        trim: true
    },
    genre:{
        type:String,
        required: true,
        trim: true
    },
    year:{
        type:Number,
        required: true,
    },
    images: {
        type: Array
    },
})

export default mongoose.model("Film" , filmSchema)