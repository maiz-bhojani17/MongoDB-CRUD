import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    deacription: {
        type: String,
        required: true,
        trim: true
    }
}, { timestamps: true })

export const PostModel = mongoose.model("posts", postSchema)