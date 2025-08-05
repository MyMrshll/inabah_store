const jwt = require('jsonwebtoken')

class JwtToken {
    async createToken(id, name, email, role,) {
    const token = await jwt.sign({id,name, email, role,}, process.env.SECRET_KEY)
    return token
    }
}