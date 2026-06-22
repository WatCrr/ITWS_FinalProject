let router = require('express').Router();

router.get("/", function(req, res) {
    res.json({
        message: "Hello World!"
    })
});

//product
var productController = require('./controllers/productController');

router.route('/products/catalogue').get(productController.getProducts);
router.route('/products').get(productController.getAProduct);

//customer
var customerController = require('./controllers/customerController');

router.route('/customer')
    .post(customerController.newUser)
    .get(customerController.getUser)
    .put(customerController.updateUser);

router.route('/customer/auth')
    .post(customerController.authUser)

//cart
var  cartController = require('./controllers/cartController');

router.route('/customer/cart')
    .get(cartController.getCart)
    .delete(cartController.clearCart);

router.route('/customer/cart/item')
    .put(cartController.addToCart)
    .delete(cartController.removeFromCart);

//order
var orderController = require('./controllers/orderController');

router.route('/customer/orders')
    .get(orderController.getOrder)
    .post(orderController.makeOrder)
    .delete(orderController.deleteOrder)
    .put(orderController.editOrder);

router.route('/customer/orders/status').put(orderController.editOrder);
router.route('/customer/orders/review').put(orderController.editOrder);

router.route('/customer/orders/all').get(orderController.getCustomersOrders);
 
router.route('/products/reviews').get(orderController.getReviews);

router.route('/products/rating').get(orderController.getRating);

module.exports = router;