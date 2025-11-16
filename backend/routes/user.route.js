

const express=require("express");
const { productUploadController, updateProductByIdController, deleteProductByIdController, getProductByIdController, allProductController } = require("../controllers/user.Controllers");
const upload=require("../config/multerConfig");

const router=express.Router();

router.post("/upload",upload.single("image"),productUploadController);

//get all Products

router.get("/getAllProducts", allProductController);
// get specific product by id
router.get("/getSpecificProduct/:productId", getProductByIdController);

// Update product by ID (with optional image upload)
router.put("/updateProduct/:productId", upload.single("image"), updateProductByIdController);

// delete product by id
router.delete("/deleteProduct/:productId", deleteProductByIdController);

module.exports=router;