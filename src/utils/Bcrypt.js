const bcrypt = require("bcrypt");


class Bcrypt {
   async hashPassword (pass) {
    const hashedPass = await bcrypt.hash(pass, 10)
    return hashedPass
    }

    async comparePassword (userPass, hashPass) {
    const isPass = await bcrypt.compare(userPass,hashPass)
    return isPass 
    }   
}

module.exports = Bcrypt