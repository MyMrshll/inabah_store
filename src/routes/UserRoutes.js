const express = require('express');
const router = express.Router();
const UserController = require('../controllers/UserController')
const verifyToken = require('../middlewares/verifyToken')

router.post('/', verifyToken, (req, res) => {UserController.createUser(req, res)})
router.post('/login', (req, res) => {UserController.login(req, res)})
router.post('/register', (req,res) => {UserController.register(req,res)})
module.exports = router