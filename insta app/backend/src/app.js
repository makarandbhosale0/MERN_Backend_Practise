const express = require('express')
const multer = require('multer')
const uploadFile = require("./services/storage.service")
const postModel = require("./src/model/postModel")
const cors = require("cors")


const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({storage: multer.memoryStorage()})

app.post("/createPost", upload.single("image"), async(req, res) => {
    console.log(req.body);
    console.log(req.file);

    const result = await uploadFile(req.file.buffer)
    console.log(result);
    
    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })

    res.json({
        message: "post created"
    })
    
    
})

app.get("/posts", async(req, res) => {
    const post = await postModel.find();


    return res.status(200).json({
        message: "post fetched successfully",
        post
    })
})

module.exports = app