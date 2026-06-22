const { CartItem, Customer, Product } = require('../models');
const verifyToken = require('../verification');

exports.getCart = [
    verifyToken,
    async function (req, res) {
        try {
            var cartOwner = await Customer.findOne({ 
                where: { login: req.user.login }, 
                attributes: ['customer_id'] 
            });

            if (cartOwner) {
                const weird_cart = await CartItem.findAll({
                    where: { customer_id: cartOwner.customer_id },
                    include: [{
                        model: Product,
                        as: 'product',
                        attributes: ['product_id', 'name', 'price']
                    }]
                });

                const cart = weird_cart.map(item => {
                    return {
                        productId: item.product.product_id,
                        name: item.product.name,
                        price: item.product.price,
                        amount: item.amount
                    };
                });

                res.json({
                    message: req.user.login + "'s cart retrieved",
                    data: cart 
                });
            }
            else {
                res.status(200).json({ error: "No such customer" });
            }
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
]

exports.addToCart = [
    verifyToken,
    async function (req, res) {
        try {
            var itemToAdd = await Product.findByPk(req.body.productId, { 
                attributes: ['product_id', 'name'] 
            });
            
            if (!itemToAdd) {
                throw new Error("There is no such product");
            }

            var cartOwner = await Customer.findOne({ 
                where: { login: req.user.login }, 
                attributes: ['customer_id'] 
            });

            if (!cartOwner) {
                throw new Error("No such customer");
            }

            const [cartItem, created] = await CartItem.findOrCreate({
                where: { 
                    customer_id: cartOwner.customer_id, 
                    product_id: itemToAdd.product_id 
                },
                defaults: { 
                    amount: req.body.amount 
                }
            });

            if (!created) {
                await cartItem.increment('amount', { by: req.body.amount });
            }

            res.json({ message: req.body.amount + " of " + itemToAdd.name + " added" });

        } catch (err) {
            res.status(500).json({error: err});
        }
    }
]

exports.removeFromCart = [
    verifyToken,
    async function (req, res) {
        try {
            var itemToRemove = await Product.findByPk(req.query.productId, { 
                attributes: ['product_id', 'name'] 
            });
            
            if (!itemToRemove) {
                throw new Error("There is no such product");
            }

            var cartOwner = await Customer.findOne({ 
                where: { login: req.user.login }, 
                attributes: ['customer_id'] 
            });
            
            if (!cartOwner) {
                throw new Error("No such customer");
            }

            var cartItem = await CartItem.findOne({ 
                where: { 
                    customer_id: cartOwner.customer_id, 
                    product_id: itemToRemove.product_id 
                }, 
                attributes: ['cart_item_id', 'amount'] 
            });

            if (!cartItem) {
                throw new Error( "There is 0 of " + itemToRemove.name + "in the cart" );
            }
                    
            await cartItem.destroy();
            
            res.json({ message: "Every " + itemToRemove.name + " removed from " + req.user.login + "'s cart" });
        } catch (err) {
            res.status(500).json({error: err})
        }
    }
]

exports.clearCart = [
    verifyToken,
    async function (req, res) {
        try {
            var cartOwner = await Customer.findOne({ 
                where: { login: req.user.login }, 
                attributes: ['customer_id'] 
            });

            if (cartOwner) {
                await CartItem.destroy({ 
                    where: { customer_id: cartOwner.customer_id } 
                });
                
                res.json({message: req.user.login + "'s cart was cleared"});
            }
            else {
                res.status(200).json({ message: "No such customer" });
            }
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
]