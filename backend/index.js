

const app=require("./app");
const connectDb = require("./config/database.Config");
require("dotenv").config();

const port=process.env.PORT;


app.get("/",(req,res)=>{
    res.send("Welcome to Home Page");
});

app.listen(port, async()=>{
    console.log(`Server is running successfully on http://localhost:${port}`);
    await connectDb();
})