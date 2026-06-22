const { Order, Customer, Product, Status } = require("../models");
const verifyToken = require('../verification');
const { Op, fn, col } = require("sequelize");

exports.makeOrder = [
    verifyToken,
    async function (req, res) {
        try {
            var customer = await Customer.findOne({ 
                where: { login: req.user.login }, 
                attributes: ['customer_id'] 
            });
            if (!customer) {
                throw new Error("No such customer");
            }

            var product = await Product.findByPk(req.body.productId, { 
                attributes: ['product_id', 'name'] 
            });
            if (!product) {
                throw new Error("No such product");
            }

            var order = Order.build();
            order.customer_id = customer.customer_id;
            order.product_id = product.product_id;
            order.amount = req.body.amount;
            order.date = Date.now();

            await order.save();

            res.json({
                message: req.amount + " of " + product.name + " ordered", 
            });
        } catch (err) {
            res.status(500).json({error: err});
        }
    }
]



exports.deleteOrder = [
    verifyToken,
    async function (req, res) {
        try {
            var customer = await Customer.findOne({ 
                where: { login: req.user.login }, 
                attributes: ['customer_id'] 
            });
            if (!customer) {
                throw new Error("No such customer");
            }

            var order = await Order.findByPk(req.query.orderId, { 
                include: [{ model: Status, as: 'status' }] 
            });
            if (!order) {
                throw new Error("No such order");
            }

            try {
                const currentStatus = order.status ? order.status.name : null;
                
                if (currentStatus == "completed") {
                    throw new Error("Can't delete completed order");
                }

                await Order.destroy({ where: { order_id: order.order_id } });
                res.json({ message: "Order deleted" });
            }
            catch(err) {
                res.status(500).json(err.message);
            }

        } catch (err) {
            res.status(500).json(err.message);
        }
    }
]



exports.getOrder = [
    verifyToken,
    async function (req, res) {
        try {
            var customer = await Customer.findOne({ 
                where: { login: req.user.login }, 
                attributes: ['customer_id'] 
            });
            if (!customer) {
                throw new Error("No such customer");
            }

            var order = await Order.findByPk(req.body.orderId, {
                include: [{ model: Status, as: 'status' }]
            });
            if (!order) {
                throw new Error("No such order");
            }

            res.json({
                message: "Order retieved",
                data: order
            });

        } catch (err) {
            res.status(500).json({error: err});
        }
    }
]



exports.editOrder = [
    verifyToken,
    async function (req, res) {
        try {
            var customer = await Customer.findOne({ 
                where: { login: req.user.login }, 
                attributes: ['customer_id'] 
            });
            if (!customer) { throw new Error("No such customer"); }

            var order = await Order.findByPk(req.body.orderId, { 
                include: [{ model: Status, as: 'status' }] 
            });
            if (!order) { throw new Error("No such order"); }

            try {
                const currentStatus = order.status ? order.status.name : null;

                if (currentStatus == "completed") {
                    if (req.body.rating) {
                        if (req.body.rating < 0 || req.body.rating > 10) { throw new Error("Invalid rating"); }
                        order.rating = req.body.rating;
                    }
                    if (req.body.review && order.rating > 0) {
                        order.review = req.body.review;
                    }
                }
                else {
                    if (req.body.amount) {
                        if (req.body.amount < 0) { throw new Error("Invalid product amount"); }
                        order.amount = req.body.amount;
                    }
                    if (req.body.status) {
                        if (["completed", "ongoing", "canceled"].includes(req.body.status)) {
                            const newStatus = await Status.findOne({ where: { name: req.body.status } });
                            if (newStatus) {
                                order.status_id = newStatus.status_id;
                            } else {
                                throw new Error("Status record not found in DB");
                            }
                        }
                        else { throw new Error("Invalid status") }
                    }
                }
                try {
                    await order.save();
                    res.json({
                        message: "Updated Order",
                    });
                } catch(err){
                    console.log(err);
                    res.json({error: err.message});
                }
            } catch (err) {
                res.status(500).json({error: err});
            }
            
        } catch (err) {
            res.status(500).json({error: err});
        }
    }
]

exports.getCustomersOrders = [
    verifyToken,
    async function (req, res) {
        try {
            var customer = await Customer.findOne({ 
                where: { login: req.user.login }, 
                attributes: ['customer_id'] 
            });
            if (!customer) { throw new Error("No such customer"); }

            try {
                const weird_orders = await Order.findAll({
                    where: { customer_id: customer.customer_id },
                    include: [
                        {
                            model: Product,
                            as: 'product',
                            attributes: ['product_id', 'name', 'price']
                        },
                        {
                            model: Status,
                            as: 'status'
                        }
                    ]
                });

                const orders = weird_orders.map(order => {
                    return {
                        productId: order.product.product_id,
                        name: order.product.name,
                        price: order.product.price,

                        orderId: order.order_id,
                        amount: order.amount,
                        date: order.date,
                        status: order.status ? order.status.name : null, 
                        rating: order.rating,
                        review: order.review,
                    };
                });

                res.json({
                    message: "Orders retrieved",
                    data: orders
                });

            } catch (err) {
                console.log(err);
                res.json({error: err.message});
            } 

        } catch (err) {
            res.status(500).json({error: err.message});
        }
    }
]


exports.getReviews = async function (req, res) {
    try {
        var product = await Product.findByPk(req.query.productId, { attributes: ['product_id'] });
        
        if (!product) {
            throw new Error("There is no such product");
        }

        const orders = await Order.findAll({
            attributes: ['rating', 'review'],
            where: { 
                product_id: product.product_id,
                rating: { [Op.gte]: 0 }
            },
            include: [{
                model: Status,
                as: 'status',
                attributes: [],
                where: { name: "completed" }, 
                required: true 
            }]
        });

        res.json({
            message: "Orders retrieved",
            data: orders
        });

    } catch (err) {
        res.status(500).json({error: err.message});
    }
}




exports.getRating = async function (req, res) {
    var product = await Product.findByPk(req.body.productId, { attributes: ['product_id'] });
    
    if (product) {
        try {
            var average = await Order.findAll({
                attributes: [
                    [fn('AVG', col('rating')), 'avgRating']
                ],
                where: {
                    product_id: product.product_id,
                    rating: { [Op.gte]: 0 }
                },
                include: [{
                    model: Status,
                    as: 'status',
                    attributes: [],
                    where: { name: "completed" },
                    required: true
                }],
                raw: true 
            });

            res.json({
                message: "Rating calculated",
                body: average[0].avgRating !== null ? parseFloat(average[0].avgRating) : null
            });
        }
        catch(err) {
            res.send(err);
        }
    }
    else {
        res.json({ message: "There is no such product" });
    }
}