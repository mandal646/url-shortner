import express from 'express';
import generatecode from '../utils/generatecode.js';
import urlModel from '../models/url.model.js';

const router = express.Router();

router.post("/",async(req,res)=>{
    const { url } = req.body;
    if(!url){
        return res.status(400).json({
            error: "please enter a url"
            
        })
    }
    if((url.startsWith("http://")==false) && (url.startsWith("https://")==false)){
        return res.status(400).json({
            error : "please enter a valid url starting with http:// or https://"
        })
    }
    if(url.length>2048){
        return res.status({
            error : "url is to long"
        })
    }

    const code = generatecode();

    const newurl = await urlModel.create({
        originalurl : url,
        shortcode : code
    })

    return res.status(201).json({
        message : "url shortned successfully",
        data : {
            originalurl : newurl.originalurl,
            shortcode : newurl.shortcode
        }
    })
});

router.get("/",async(req,res)=>{
    try {
        const urls = await urlModel.find();
        return res.status(200).json({
            message : "url fetched successfully",
            data : {
                urls
            }
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error : "error in get allurl api"
        })
    }
});

router.delete("/:id",async(req,res)=>{
    try {
        const { id } = req.params
        const url = await urlModel.findById(id);
        if(!url){
            return res.status(404).json({
                message : "url not found"
            })
        }
        await urlModel.findByIdAndDelete(id);
        return res.status(200).json({
            message : "URL deleted successfully"
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message : "error in delete api"
        })
    }
})


export default router;