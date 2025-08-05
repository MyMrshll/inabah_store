const jwt = require('jsonwebtoken')

const verifyToken = async (req, res, next) => {
  try {
    const token = req.cookies.token; // nama cookie: 'token'

    if (!token) {
      return res
        .status(401)
        .json({ message: "No Token Provide!" });
    }

    await jwt.verify(token, process.env.SECRET_KEY, (err, decode) => {
      if (err) return res.status(403).json({ message: "Token not valid!" });

      req.user = decode; // Data dari payload token
      next();
    });
  } catch (error) {
    return res.json(error);
  }
};

module.exports = verifyToken;
