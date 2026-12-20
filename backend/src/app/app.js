import express from 'express';
import urlroute from '../routes/url.routes.js';
import urlModel from '../models/url.model.js';

const app = express();
app.use(express.json());



app.use("/api/url",urlroute);

app.get("/:code",async(req,res)=>{
    try {
        const { code } =req.params;
    const url = await urlModel.findOne({
        shortcode : code
    });
    if(!url){
        return res.status(404).json({
            error : "url not found"
        })
    }
    res.redirect(302,url.originalurl)

    await urlModel.findOneAndUpdate({
        shortcode : code
    },{
        $inc : {clicks : 1}
    })



    } catch (error) {
        console.log(error);
        
    }

    
})

export default app;