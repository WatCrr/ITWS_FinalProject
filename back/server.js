let express = require("express");
let app = express();

var cors = require('cors')

let apiRoutes = require("./api-routes");
let bodyParser = require("body-parser");

const { sequelize } = require('./models');
const { Product } = require('./models');
const initialProducts = require('../productsExample.json');

app.use(cors())

app.use(bodyParser.urlencoded({
  extended:true
}));

app.use(bodyParser.json());

sequelize.authenticate()
  .then(async () => {
    try {
      const count = await Product.count();
        
        if (count === 0) {
            await Product.bulkCreate(initialProducts);
        }
    }
    catch(error) {
      console.error('Database dump error: ', error);
    }
    console.log('Connection has been established successfully.')
  })
  .catch(error => console.error('Unable to connect to the database:', error));

var port = process.env.PORT || 8080;

app.get('/', (req, res) => res.send("Hello world"));

app.use('/api', apiRoutes);

app.listen(port, function(){
  console.log("Running our API on the port " + port);
});