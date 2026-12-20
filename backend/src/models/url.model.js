import mongoose from "mongoose";

const UrlSchema = new mongoose.Schema({
    originalurl : {
        type : String,
        required : true
    },
    shortcode : {
        type : String,
        required : true
    },
    clicks : {
        type : Number,
        default : 0
    }
},{
    timestamps : true
})

const urlModel = new mongoose.model("urls",UrlSchema);

export default urlModel;