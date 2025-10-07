const Cart = require("../models/cart.model.js");

module.exports = {
  // Lấy giỏ hàng theo user_id
  getByUserId: (req, res) => {
    const user_id = req.params.user_id;
    Cart.getByUserId(user_id, (err, result) => {
      if (err) {
        return res.status(500).send({ message: err.message });
      }
      res.send(result);
    });
  },

  // Tạo giỏ mới cho user (nếu chưa có)
  createForUser: (req, res) => {
    const { user_id } = req.body;
    Cart.createForUser(user_id, (err, result) => {
      if (err) {
        return res.status(500).send({ message: err.message });
      }
      res.send(result);
    });
  },

  // Thêm sản phẩm vào giỏ
  addItem: (req, res) => {
    const { cart_id, product_id, quantity } = req.body;
    Cart.addItem(cart_id, product_id, quantity, (err, result) => {
      if (err) {
        return res.status(500).send({ message: err.message });
      }
      res.send(result);
    });
  },

  // Cập nhật số lượng sản phẩm trong giỏ
  updateItem: (req, res) => {
    const { cart_id, product_id, quantity } = req.body;
    Cart.updateItem(cart_id, product_id, quantity, (err, result) => {
      if (err) {
        return res.status(500).send({ message: err.message });
      }
      res.send(result);
    });
  },

  // Xóa 1 sản phẩm khỏi giỏ
  removeItem: (req, res) => {
    const { cart_id, product_id } = req.body;
    Cart.removeItem(cart_id, product_id, (err, result) => {
      if (err) {
        return res.status(500).send({ message: err.message });
      }
      res.send(result);
    });
  },

  // Xóa toàn bộ giỏ hàng
  clear: (req, res) => {
  const { cart_id } = req.params;
  Cart.clear(cart_id, (err, result) => {
    if (err) return res.status(500).send({ message: err.message });
    res.send(result);
  });
}
};
