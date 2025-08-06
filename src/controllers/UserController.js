const UserService = require("../services/UserServices");

class UserController extends UserService {
  async createUser(req, res) {
    const { name, email, password, role } = req.body;

    try {
      if (req.user.role != "admin") {
        return res.status(403).json({
          message: "Unauthorized",
        });
      }

      if (!email) {
        return res.status(400).json({
          message: "Email Required",
        });
      }

      const isEmail = await super.findUserByEmail(email);

      if (isEmail) {
        return res.status(400).json({
          message: "Email Already Exist",
        });
      }

      const createUser = await super.createUser(name, email, password, role);
      delete createUser.password;
      res.json({
        status: 201,
        messsage: "Success Create User",
        user: createUser,
      });
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }

  async login(req, res) {
    try {
      const { email, password } = req.body;

      const result = await super.login(email, password);

      if (!result.success) {
        return res.status(400).json({ message: result.message });
      }

      // Simpan token ke cookie
      res.cookie("token", result.token, {
        httpOnly: true,
        secure: false, // true jika di HTTPS
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000, // 1 hari
      });

      res.status(200).json({
        message: result.message,
        user: result.user,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }

  async register(req, res) {
    try {
      const { name, email, password, confirmPassword } = req.body;
      const result = await super.register(
        name,
        email,
        password,
        confirmPassword
      );
      if (!result.success) {
        return res.status(400).json({ message: result.message });
      }
      res.status(200).json({
        message: result.message,
        user: result.user,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }
}

module.exports = new UserController();
