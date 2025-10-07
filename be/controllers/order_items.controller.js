const O = require("../models/order_items.model.js");

module.exports = {
  getAll: (req, res) => {
    O.getAll((err, result) => {
      if (err) return res.status(500).send({ message: "Lỗi khi lấy tất cả order_items", error: err });
      res.send(result);
    });
  },

  getById: (req, res) => {
    const id = req.params.id;
    O.getById(id, (err, result) => {
      if (err) return res.status(500).send({ message: "Lỗi khi lấy order_item", error: err });
      res.send(result);
    });
  },

  insert: (req, res) => {
    const order_items = req.body;
    O.insert(order_items, (err, result) => {
      if (err) return res.status(500).send({ message: "Lỗi khi thêm order_item", error: err });
      res.send(result);
    });
  },

  update: (req, res) => {
    const order_items = req.body;
    const id = req.params.id;
    O.update(order_items, id, (err, result) => {
      if (err) return res.status(500).send({ message: "Lỗi khi cập nhật order_item", error: err });
      res.send(result);
    });
  },

  delete: (req, res) => {
    const id = req.params.id;
    O.delete(id, (err, result) => {
      if (err) return res.status(500).send({ message: "Lỗi khi xóa order_item", error: err });
      res.send(result);
    });
  },

  // 🔹 Lấy chi tiết sản phẩm theo order_id
  getByOrderId: (req, res) => {
    const orderId = req.params.orderId;
    O.getByOrderId(orderId, (err, result) => {
      if (err) return res.status(500).send({ message: "Lỗi khi lấy chi tiết order_items", error: err });
      res.send(result);
    });
  },
};
