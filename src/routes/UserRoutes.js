const express = require('express');
const router = express.Router();
const UserController = require('../controllers/UserController')

router.post('/', (req, res) => {UserController.createUser(req, res)})
router.post('/login', (req, res) => {UserController.createUser(req, res)})
module.exports = router