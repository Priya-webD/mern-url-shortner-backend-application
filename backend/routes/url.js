import express from "express";
// On case-sensitive filesystems (Linux) the filename must match exactly.
// The model file is `models/Url.js` so import with matching case.
import Url from "../models/Url.js";
import { nanoid } from "nanoid";

const router = express.Router();

router.post("/shorten", async (req, res) => {
    try{
        const { originalUrl } = req.body;
        //check if the url already exists in the database 

        if(!originalUrl){
            return res.status(400).json({ error: "Original URL is required"});
        }

        //check user provides real url
        try{
            new URL(originalUrl);
        }catch{
            return res.status(400).json({ error: "Invalid URL"});
        }

        let shortId;
        let exists = true; //to check if the generated shortId already exists in the database
        //to avoid collision of shortId we will generate a new one until we get a unique shortId
        while(exists){
            shortId = nanoid(7); //generate a random shortId of length 7
            exists = await Url.findOne({ shortId }); 
        }

        const url = await Url.create({
            shortId, originalUrl
        });

        res.json({
            shortId: url.shortId,
            shorturl: `${process.env.BASE_URL}/${url.shortId}`, //to return the full short url to the frontend
        })
        
    }catch(error){
        console.log(error);
        res.status(500).json({ error: "Server error"});
    }
});


//route responsible for redirecting user to original url when they access the short url
router.get("/:shortId", async (req, res) => {
    try{
        const { shortId } = req.params;
        const url = await Url.findOne({ shortId });
        if(!url) return res.status(404).json({ error: "URL not found"});

        url.clicks += 1; //increment the clicks count for the url
        await url.save();

        return res.redirect(url.originalUrl); //redirect the user to the original url

    }catch(error){
        console.log(error);
        res.status(500).json({ error: "Server error"});
    }

});

export default router;