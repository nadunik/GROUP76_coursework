const addToCartModel = require("../../models/cartProduct")

const addToCartController = async(req, res) => {
    try {
        const { productId } = req?.body
        const currentUSer = req.userId

        const isProductAvailable = await addToCartModel.findOne({ productId }) 

   
         
        if(isProductAvailable){
            return res.json({
                message : "Already Exist in Add To Cart",
                success : false,
                error : true
            })
        }

        const payload = {
            productId: productId,
            quantity: 1,
            userId: currentUSer
        }

        const newAddToCart = new addToCartModel(payload)
        const saveProduct = await newAddToCart.save()

        return res.json({
            Data : saveProduct,
            message : "Product Added To Cart",
            success : true,
            error : false
        })

    } catch (err) {
        res.json({
            message: err?.message || err,
            error: true,
            success: false

        })
    }
}

module.exports = addToCartController