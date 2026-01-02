const express = require('express')

const router = express.Router()

const authToken = require('../middleware/authToken')
const userLogout = require('../controller/user/userLogout')
const allUsers = require('../controller/user/allUsers')
const getProductController = require('../controller/product/getProduct')
const updateProductController = require('../controller/product/updateProduct')
const updateUser = require('../controller/user/updateUser')
const UploadProductController = require('../controller/product/uploadProduct')
const userDetailsController = require('../controller/user/userDetails')
const userSignInController = require('../controller/user/userSignIn')
const userSignUpController = require('../controller/user/userSignUp')
const getCategoryProduct = require('../controller/product/getCategoryProductOne')
const getCategoryWiseProduct = require('../controller/product/getCategoryWiseProduct')
const getProductDetails = require('../controller/product/getProductDetails')
const addToCartController = require('../controller/user/addToCartController')
const countAddToCartProduct = require('../controller/user/countAddToCartProduct')
const addToCartViewProduct = require('../controller/user/addToCartViewProduct')
const updateAddToCartProduct = require('../controller/user/updateAddToCartProduct')
const deleteAddToCartProduct = require('../controller/user/deleteAddToCartProduct')
const searchProduct = require('../controller/product/searchProduct')
const filterProductController = require('../controller/product/filterProduct')
const deleteUserController = require('../controller/user/deleteUserController')
const reviewController = require('../controller/product/reviewController')
const couponController = require('../controller/product/couponController')
const addressController = require('../controller/product/addressController')
const paymentMethodController = require('../controller/product/paymentMethodController')
const categoryController = require('../controller/product/categoryController');





router.post("/signup",userSignUpController)
router.post("/signin",userSignInController)
router.get("/user-details",authToken,userDetailsController)
router.get("/userLogout",userLogout)


//admin panel
router.get("/all-user",authToken,allUsers)
router.post("/update-user",authToken,updateUser)
router.delete('/delete-user/:id', authToken, deleteUserController);

//product 
router.post("/upload-product",authToken,UploadProductController)
router.get("/get-product",getProductController)
router.post("/update-product",authToken,updateProductController)
router.get("/get-categoryProduct",getCategoryProduct)
router.post("/category-product",getCategoryWiseProduct)
router.post("/product-details",getProductDetails)
router.get("/search",searchProduct)
router.post("/filter-product",filterProductController)
//reviewa
router.get('/reviews', authToken, reviewController.getReviews); 
router.post('/reviews', authToken, reviewController.createReview);
router.put('/reviews/:id', authToken, reviewController.updateReview);
router.delete('/reviews/:id', authToken, reviewController.deleteReview);
//coupons
router.post('/coupons/create', couponController.createCoupon);
router.get('/coupons', couponController.getCoupons);
router.put('/coupons/:id', couponController.updateCoupon);
router.delete('/coupons/:id', couponController.deleteCoupon);
router.post('/coupons/validate', couponController.validateCoupon);
//shipping addresses
router.post('/addresses', authToken, addressController.createAddress);
router.get('/addresses',  authToken, addressController.getAddresses);
router.put('/addresses/:id', authToken, addressController.updateAddress);
router.delete('/addresses/:id', authToken, addressController.deleteAddress);
//payment methods
router.post('/payment-methods', authToken, paymentMethodController.createPaymentMethod);
router.get('/payment-methods', authToken, paymentMethodController.getPaymentMethods);
router.put('/payment-methods/:id', authToken, paymentMethodController.updatePaymentMethod);
router.delete('/payment-methods/:id', authToken, paymentMethodController.deletePaymentMethod);
//categories
router.post('/categories', authToken, categoryController.createCategory);
router.get('/categories', categoryController.getCategories);
router.put('/categories/:id', authToken, categoryController.updateCategory);
router.delete('/categories/:id', authToken, categoryController.deleteCategory);

//user add to cart
router.post("/addtocart",authToken,addToCartController)
router.get("/countAddToCartProduct",authToken,countAddToCartProduct)
router.get("/view-card-product",authToken,addToCartViewProduct)
router.post("/update-cart-product",authToken,updateAddToCartProduct)
router.post("/delete-cart-product",authToken,deleteAddToCartProduct)




module.exports = router