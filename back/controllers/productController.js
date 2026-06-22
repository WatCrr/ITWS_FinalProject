const { Product, Order, Category, Status } = require("../models"); 
const { Op, fn, col } = require("sequelize");


/*categories:
bread
pie
bisquit
pastry
cracker*/


exports.getProducts = async function(req, res) {
    try {
        const minPrice = parseInt(req.query.minprice) || 0;
        const maxPrice = parseInt(req.query.maxprice) || Number.MAX_SAFE_INTEGER;

        const queryOptions = {
            attributes: {
                include: [
                    [fn('AVG', col('orders.rating')), 'rating']
                ]
            },
            where: {
                price: {
                    [Op.gte]: minPrice,
                    [Op.lte]: maxPrice
                }
            },
            include: [
                {
                    model: Order,
                    as: 'orders',
                    attributes: [],
                    where: { rating: { [Op.gte]: 0 } },
                    required: false,
                    include: [
                        {
                            model: Status,
                            as: 'status',
                            attributes: [],
                            where: { name: "completed" } 
                        }
                    ]
                }
            ],
            group: ['Product.product_id', 'category.category_id'] 
        };

        if (req.query.categories) {
            const categoriesArray = req.query.categories.split(",");
            queryOptions.include.push({
                model: Category,
                as: 'category',
                where: { name: { [Op.in]: categoriesArray } },
                required: true 
            });
        } else {
            queryOptions.include.push({
                model: Category,
                as: 'category',
                required: false
            });
        }

        const products = await Product.findAll(queryOptions);

        res.json({
            status: "success",
            message: "Products retrieved successfully",
            data: products
        });

    } catch (err) {
        console.error(err);
        res.json({
            status: "error",
            message: err.message || err 
        });
    }
}

exports.getAProduct = async function(req, res) {
    try {
        const product = await Product.findByPk(req.query.productId, {
            attributes: {
                include: [
                    [fn('AVG', col('orders.rating')), 'rating']
                ]
            },
            include: [
                {
                    model: Order,
                    as: 'orders',
                    attributes: [],
                    where: { rating: { [Op.gte]: 0 } },
                    required: false,
                    include: [
                        {
                            model: Status,
                            as: 'status',
                            attributes: [],
                            where: { name: "completed" }
                        }
                    ]
                },
                {
                    model: Category,
                    as: 'category',
                    required: false
                }
            ],
            group: ['Product.product_id', 'category.category_id']
        });

        if (!product) {
            throw new Error("Product not found");
        }

        const productData = product.toJSON();
        
        var res_product = {
            _id: productData.product_id, 
            name: productData.name,
            image: productData.image,
            category: productData.category ? productData.category.name : null,
            price: productData.price,
            description: productData.description,
            rating: productData.rating === null ? -1 : parseFloat(productData.rating)
        };

        res.json({
            message: "Produt details",
            data: res_product
        });

    } catch (err) {
        res.status(500).json({error: err.message});
    }
}

