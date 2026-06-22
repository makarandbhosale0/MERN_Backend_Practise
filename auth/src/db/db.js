const mongoose = require('mongoose');



async function connectDB() {

    try{
        await mongoose.connect("mongodb url")
        console.log("database conneted successfully")
    }catch{
        console.error("database connection error", err);
        
    }
    
}

module.exports = connectDB;