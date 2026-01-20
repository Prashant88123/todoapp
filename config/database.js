const mongoose = require("mongoose");

require("dotenv").config();

const dbConnect=()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>console.log("DB connected sucessfully"))
    .catch((error)=>{
        console.log("Issule in DB connection");
        console.error(error.message);
        process.exit(1);
    });
}

module.exports=dbConnect;