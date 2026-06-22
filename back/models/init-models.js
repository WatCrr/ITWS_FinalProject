var DataTypes = require("sequelize").DataTypes;
var _cart_item = require("./cart_item");
var _category = require("./category");
var _customer = require("./customer");
var _order = require("./order");
var _product = require("./product");
var _status = require("./status");

function initModels(sequelize) {
  var CartItem = _cart_item(sequelize, DataTypes);
  var Category = _category(sequelize, DataTypes);
  var Customer = _customer(sequelize, DataTypes);
  var Order = _order(sequelize, DataTypes);
  var Product = _product(sequelize, DataTypes);
  var Status = _status(sequelize, DataTypes);

  Product.belongsTo(Category, { as: "category", foreignKey: "category_id"});
  Category.hasMany(Product, { as: "products", foreignKey: "category_id"});
  
  CartItem.belongsTo(Customer, { as: "customer", foreignKey: "customer_id"});
  Customer.hasMany(CartItem, { as: "cart_items", foreignKey: "customer_id"});
  
  Order.belongsTo(Customer, { as: "customer", foreignKey: "customer_id"});
  Customer.hasMany(Order, { as: "orders", foreignKey: "customer_id"});
  
  CartItem.belongsTo(Product, { as: "product", foreignKey: "product_id"});
  Product.hasMany(CartItem, { as: "cart_items", foreignKey: "product_id"});
  
  Order.belongsTo(Product, { as: "product", foreignKey: "product_id"});
  Product.hasMany(Order, { as: "orders", foreignKey: "product_id"});
  
  Order.belongsTo(Status, { as: "status", foreignKey: "status_id"});
  Status.hasMany(Order, { as: "orders", foreignKey: "status_id"});

  return {
    CartItem,
    Category,
    Customer,
    Order,
    Product,
    Status,
  };
}

module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;