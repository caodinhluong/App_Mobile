var express = require('express');
var router = express.Router();
const cartController = require("../controllers/cart.controller");

// Lấy giỏ hàng theo user_id
router.get('/:user_id', cartController.getByUserId);

// Tạo giỏ mới cho user
router.post('/create', cartController.createForUser);

// Thêm sản phẩm vào giỏ
router.post('/add', cartController.addItem);

// Cập nhật số lượng sản phẩm trong giỏ
router.put('/update', cartController.updateItem);

// Xóa 1 sản phẩm khỏi giỏ
router.delete('/remove', cartController.removeItem);

// Xóa toàn bộ giỏ hàng
router.delete('/clear/:cart_id', cartController.clear);

module.exports = router;
