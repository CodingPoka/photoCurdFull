const { default: mongoose } = require("mongoose")




const connectDb= async ()=>{
    try{
        await mongoose.connect(process.env.DB_URL);
        console.log("Database connected successfully");
    }catch(error){
        console.log("Database connection failed");
        console.log(error.message);
        process.exit(1);
    }
}

module.exports=connectDb;