



const express=require('express');
const app=express();

const productRouter=require("./routes/user.route");

app.use(express.json());
app.use(express.urlencoded({extended:true}));


app.use("/api",productRouter);


module.exports=app;