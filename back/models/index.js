const { Sequelize } = require('sequelize');
const initModels = require('./init-models');

const sequelize = new Sequelize('itws_final', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
});

const models = initModels(sequelize);

module.exports = {
    ...models,
    sequelize
};