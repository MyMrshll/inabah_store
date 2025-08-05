const { PrismaClient } = require("../generated/prisma");
const prisma = new PrismaClient();
const Bcrypt = require("../utils/Bcrypt");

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
      const userFind = await prisma.user.findFirst({
        where: {
          email,
        },
      });

      if(!userFind) {
        return {user : "Not Found"}
      }

      const isPass = await super.comparePassword(password, userFind.password)
      return isPass

    } catch (error) {}
  }
}

module.exports = UserService;
