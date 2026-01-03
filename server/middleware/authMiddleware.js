const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    const token = req.header('Authorization');
    // Expect "Bearer <token>"
    if (!token) return res.status(401).json({ message: 'Access Denied. No token provided.' });

    const bearerWord = token.split(" ")[0];
    const bearerToken = token.split(" ")[1];

    if (bearerWord !== 'Bearer' || !bearerToken) {
        return res.status(401).json({ message: 'Access Denied. Invalid token format.' });
    }

    try {
        const verified = jwt.verify(bearerToken, process.env.JWT_SECRET || 'secret');
        req.user = verified;
        next();
    } catch (err) {
        res.status(400).json({ message: 'Invalid Token' });
    }
};
