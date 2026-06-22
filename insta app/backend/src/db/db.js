const mongoose = require('mongoose')

async function connectDB() {
    await mongoose.connect("mongodb_url")

    console.log("connected to database")

}

module.exports = connectDB