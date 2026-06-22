const { Customer } = require('../models');
var jwt = require('jsonwebtoken');
var verifyToken = require('../verification');

//
//cool hash function made by 'bryc' on github
/*
const cyrb53 = (str, seed = 0) => {
    let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
    for(let i = 0, ch; i < str.length; i++) {
        ch = str.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1  = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
    h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2  = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
    h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}; */
//

exports.newUser = async function(req, res) {
    try {
        const checkCustomer = await Customer.findOne({ 
            where: { login: req.body.login },
            attributes: ['customer_id'] 
        });

        if (checkCustomer) {
            throw new Error("User already exists");
        }

        const savedCustomer = await Customer.create({
            first_name: req.body.firstName,
            last_name: req.body.lastName,
            email: req.body.email,
            phone: req.body.phone,
            address: req.body.address,
            login: req.body.login,
            password: req.body.password 
        });

        res.json({
            message: "New customer created",
            data: savedCustomer
        });

    } catch(err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getUser = [
    verifyToken,
    async function (req, res) {
        try {
            const customer = await Customer.findOne({ 
                where: { login: req.user.login } 
            });

            if (customer) {
                const { first_name: firstName, last_name: lastName, ...rest } = customer.toJSON();

                res.json({
                    message: "User details",
                    data: { firstName, lastName, ...rest }
                });
            } else {
                throw new Error("Wrong login");
            }

        } catch (err) {
            res.status(500).json({ error: err });
        }
    }
]

exports.authUser = async function (req, res) {
    try {
        const customer = await Customer.findOne({ 
            where: { 
                login: req.body.login, 
                password: req.body.password 
            }
        });

        if (customer) {
            const token = jwt.sign({ login: customer.login }, 'yek', { expiresIn: 4 * 3600 });
            res.json({ data: token });
        } else {
            throw new Error("Wrong login or password");
        }

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
}

exports.updateUser = [
    verifyToken,
    async function (req, res) {
        try {
            const customer = await Customer.findOne({ 
                where: { login: req.user.login } 
            });

            if (customer) {
                if (req.body.firstName) customer.firstName = req.body.firstName;
                if (req.body.lastName) customer.lastName = req.body.lastName;
                if (req.body.email) customer.email = req.body.email;
                if (req.body.phone) customer.phone = req.body.phone;
                if (req.body.address) customer.address = req.body.address;
                if (req.body.password) customer.password = req.body.password;
                
                const savedCustomer = await customer.save();
                
                const { first_name: firstName, last_name: lastName, ...rest } = savedCustomer.toJSON();
                
                res.json({
                    message: "Updated " + req.query.login, 
                    data: { firstName, lastName, ...rest }
                });
            } else {
                throw new Error("Wrong login");
            }

        } catch (err) {
            res.send({ error: err.message }); 
        }
    }
]