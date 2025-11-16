const { default: mongoose } = require("mongoose");



const ProductSchema = new mongoose.Schema({
    productName:{
        type:String,
        required:true,
    },
    price:{
        type:Number,
        required:true,
    },
    quantity:{
        type:Number,
        required:true,
    },
    productId:{
        type:String,
        required:true,
        unique:true,
    },
    image:{
        type:String,
        required:true,
    }

})


const Product= mongoose.model("product",ProductSchema);

module.exports=Product;