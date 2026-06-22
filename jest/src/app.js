const express = require("express")
const validationMiddleware = require("./middleware/validation.middleware")

const app = express();

app.get("/", (req, res) => {
    res.status(200).json({
        message: "hello world"
    })
})

app.post("/", validationMiddleware.validateResult(), async(req, res) => {
    const {username, email, password} = req.body
    
})

module.exports = app;