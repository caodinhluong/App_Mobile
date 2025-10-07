var express = require('express');
var router = express.Router();
const usersController = require("../controllers/users.controller");

router.get('/', usersController.getAll);
router.get('/:id', usersController.getById);
router.post('/', usersController.insert);
router.put('/:id', usersController.update);
router.delete('/:id', usersController.delete);

router.put('/:id/profile', usersController.updateProfile);   // cập nhật thông tin (tên, sđt, địa chỉ)
router.put('/:id/password', usersController.changePassword); // đổi mật khẩu
module.exports = router;
