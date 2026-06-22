const mongoose = require('mongoose')

async function connectDB() {
    await mongoose.connect("mongodb uri")
    console.log("connected to DB")

    
}

module.exports = connectDB