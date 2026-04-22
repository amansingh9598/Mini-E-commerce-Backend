const mongoose = require("mongoose");

const mongoDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected successfully");
    }catch{
        console.log("Database not connected, try again later");
    }
    
}

module.exports = mongoDB;