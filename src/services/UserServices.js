const { PrismaClient } = require("../generated/prisma");
const prisma = new PrismaClient();
const Bcrypt = require("../utils/Bcrypt");
const jwt = require('jsonwebtoken')

class UserService extends Bcrypt {
  async findUserByEmail(email) {
    const isEmail = await prisma.user.findUnique({
      where: {
        email,
      },
    });
    return isEmail;
  }

  async createUser(name, email, password, role) {
    try {
      const hashedPass = await super.hashPassword(password);
      const userCreated = await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPass,
          role,
        },
      });
      return userCreated;
    } catch (error) {
      console.error(error);
    }
  }

  async login(email, password) {
    try {
      if (!email || !password) {
        return { success: false, message: "Email dan password wajib diisi" };
      }

      const user = await prisma.user.findFirst({
        where: { email },
      });

      if (!user) {
        return { success: false, message: "Email tidak terdaftar" };
      }

      const isMatch = await super.comparePassword(password, user.password); // atau super.comparePassword

      if (!isMatch) {
        return { success: false, message: "Email atau Password salah" };
      }

      const token = await jwt.sign(user, process.env.SECRET_KEY);

      return {
        success: true,
        message: "Login berhasil",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      };
    } catch (error) {
      console.error("Login Service Error:", error);
      return { success: false, message: "Terjadi kesalahan server" };
    }
  }
}

module.exports = UserService;
