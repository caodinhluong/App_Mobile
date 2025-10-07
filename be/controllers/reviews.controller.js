const R = require("../models/reviews.model.js");

module.exports = {
  // Lấy tất cả review
  getAll: (req, res) => {
    R.getAll((err, result) => {
      if (err) {
        res.status(500).send({ message: err.message || "Lỗi khi lấy reviews" });
      } else {
        res.send(result);
      }
    });
  },

  // Lấy review theo ID
  getById: (req, res) => {
    const id = req.params.id;
    R.getById(id, (err, result) => {
      if (err) {
        res.status(500).send({ message: err.message || "Lỗi khi lấy review" });
      } else {
        res.send(result);
      }
    });
  },

  // Lấy review theo product_id
  getByProductId: (req, res) => {
    const productId = req.params.productId;
    R.getByProductId(productId, (err, result) => {
      if (err) {
        res.status(500).send({ message: err.message || "Lỗi khi lấy reviews theo product_id" });
      } else {
        res.send(result);
      }
    });
  },

  // Thêm review mới
  // Thêm review mới
  insert: (req, res) => {
    const { order_id, product_id, user_id, rating, comment } = req.body;

    // Validate dữ liệu đầu vào
    if (!order_id || !product_id || !user_id || !rating) {
      return res.status(400).send({
        message: "Thiếu thông tin bắt buộc: order_id, product_id, user_id, rating",
      });
    }

    const reviewData = {
      order_id,
      product_id,
      user_id,
      rating,
      comment: comment || "", // cho phép comment rỗng
      created_at: new Date(),
    };

    R.insert(reviewData, (err, result) => {
      if (err) {
        res.status(500).send({ message: err.message || "Lỗi khi thêm review" });
      } else {
        res.status(201).send({
          message: "Thêm review thành công",
          review: result,
        });
      }
    });
  },


  // Cập nhật review
  update: (req, res) => {
    const review = req.body;
    const id = req.params.id;
    R.update(review, id, (err, result) => {
      if (err) {
        res.status(500).send({ message: err.message || "Lỗi khi cập nhật review" });
      } else {
        res.send(result);
      }
    });
  },

  // Xóa review
  delete: (req, res) => {
    const id = req.params.id;
    R.delete(id, (err, result) => {
      if (err) {
        res.status(500).send({ message: err.message || "Lỗi khi xóa review" });
      } else {
        res.send(result);
      }
    });
  },
  // Lấy review theo order_id và user_id
  getByOrderAndUser: (req, res) => {
    const { orderId, userId } = req.params;

    if (!orderId || !userId) {
      return res.status(400).send({
        message: "Thiếu orderId hoặc userId",
      });
    }

    R.getByOrderAndUser(orderId, userId, (err, result) => {
      if (err) {
        res
          .status(500)
          .send({ message: err.message || "Lỗi khi lấy reviews theo order_id và user_id" });
      } else {
        res.send(result); // Trả về list các review của user trong đơn hàng
      }
    });
  },
  getByOrderUserProduct: (req, res) => {
  const { orderId, userId, productId } = req.params;
  R.getByOrderUserProduct(orderId, userId, productId, (err, result) => {
    if (err) {
      res.status(500).send({ message: err.message || "Lỗi khi lấy review" });
    } else {
      res.send(result);
    }
  });
},


};
