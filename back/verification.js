const jwt = require('jsonwebtoken');

function verifyToken(req, res, next) {
    const token = req.headers['token'];

    if (!token) {
        return res.status(401).json({ error: 'Access denied. No token provided.' });
    }

    try {
        const payload = jwt.verify(token, 'yek');
        req.user = {login: payload.login}
        next();
    } catch (err) {
        return res.status(403).json({ error: 'Invalid or expired token.' });
    }
}

module.exports = verifyToken;
