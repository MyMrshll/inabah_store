const UserService = require('../services/UserServices')

class UserController extends UserService{
  async createUser(req, res) {
    const {name, email, password, role} = req.body;

    try {
      if(!email){
        return res.status(400).json({
          message : "Email Required"
        })
      }

      const isEmail = await super.findUserByEmail(email)

      if (isEmail) {
       return res.status(400).json({
          message : "Email Already Exist"
        })
      }

      const createUser = await super.createUser(name, email, password, role)
      delete createUser.password
      res.json({
        status : 201,
        messsage : "Success Create User",
        user : createUser
       });
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async login(req, res) {
    const {email, password} = req.body
    const isLogin = await super.login(email, password)
  }
}

module.exports = new UserController();
