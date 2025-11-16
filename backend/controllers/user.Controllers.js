

const Product=require("../models/product.Model");

exports.productUploadController= async (req,res)=>{
   try{

    const {productName,price, quantity, productId}=req.body;
    const image=req.file.path;


     const product=new Product({
        productId,
        productName,
        price,
        quantity,
        image
     })

     await product.save();

     return res.status(201).json({
        success:true,
        message:"Product created successfully",
        product
     })
   }catch(error){
    return res.status(500).json({
        success:false,
        message:error.message,
    })
   }

}

exports.allProductController = async (req, res) => {
  try {
    // Fetch all products from the database
    const products = await Product.find();

    // If no products found
    if (!products || products.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No products found",
      });
    }

    // Success response
    return res.status(200).json({
      success: true,
      message: "All products fetched successfully",
      products,
    });

  } catch (error) {
    // Error handling
    return res.status(500).json({
      success: false,
      message: "Error while fetching products",
      error: error.message,
    });
  }
};



// ✅ Get a specific product by ID
exports.getProductByIdController = async (req, res) => {
  try {
    const { productId } = req.params; // get the id from URL
    const product = await Product.findOne({ productId: productId });


    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching product",
      error: error.message,
    });
  }
};


//✅ Delete a product by ID
exports.deleteProductByIdController = async (req, res) => {
  try {
    const { productId } = req.params; // get id from URL

    const deletedProduct = await Product.findOneAndDelete({ productId: productId });


    if (!deletedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      deletedProduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting product",
      error: error.message,
    });
  }
};

// ✅ Update product by ID

exports.updateProductByIdController = async (req, res) => {
  try {
    const { productId } = req.params; // custom productId
    const { productName, price, quantity } = req.body;
    let updatedData = { productName, price, quantity };

    // update image if provided
    if (req.file && req.file.path) {
      updatedData.image = req.file.path;
    }

    // Update by custom productId
    const updatedProduct = await Product.findOneAndUpdate(
      { productId: productId },
      updatedData,
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating product",
      error: error.message,
    });
  }
};