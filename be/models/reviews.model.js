const db = require("../common/db");

const Reviews = function (reviews) {
  this.review_id = reviews.review_id;
  this.order_id = reviews.order_id;
  this.product_id = reviews.product_id;
  this.user_id = reviews.user_id;
  this.rating = reviews.rating;
  this.comment = reviews.comment;
  this.created_at = reviews.created_at;
};

// Lấy review theo ID
Reviews.getById = (review_id, callback) => {
  const sqlString = "SELECT * FROM reviews WHERE review_id = ?";
  db.query(sqlString, [review_id], (err, result) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, result[0] || null); // Nếu không có thì trả về null
  });
};

// Lấy tất cả review
Reviews.getAll = (callback) => {
  const sqlString = "SELECT * FROM reviews";
  db.query(sqlString, (err, result) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, result);
  });
};

// Lấy review theo product_id
Reviews.getByProductId = (productId, callback) => {
  const sqlString = `
    SELECT r.*, u.full_name 
    FROM reviews r
    LEFT JOIN users u ON r.user_id = u.user_id
    WHERE r.product_id = ?
    ORDER BY r.created_at DESC
  `;
  db.query(sqlString, [productId], (err, result) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, result);
  });
};

// Thêm review mới
Reviews.insert = (review, callback) => {
  const sqlString = "INSERT INTO reviews SET ?";
  db.query(sqlString, review, (err, res) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, { review_id: res.insertId, ...review });
  });
};

// Cập nhật review
Reviews.update = (review, review_id, callback) => {
  const sqlString = "UPDATE reviews SET ? WHERE review_id = ?";
  db.query(sqlString, [review, review_id], (err, res) => {
    if (err) {
      return callback(err, null);
    }
    if (res.affectedRows === 0) {
      return callback(new Error("Không tìm thấy review với review_id = " + review_id), null);
    }
    callback(null, { message: `Cập nhật review với review_id = ${review_id} thành công` });
  });
};

// Xóa review
Reviews.delete = (review_id, callback) => {
  const sqlString = "DELETE FROM reviews WHERE review_id = ?";
  db.query(sqlString, [review_id], (err, res) => {
    if (err) {
      return callback(err, null);
    }
    if (res.affectedRows === 0) {
      return callback(new Error("Không tìm thấy review với review_id = " + review_id), null);
    }
    callback(null, { message: `Xóa review với review_id = ${review_id} thành công` });
  });
};
// Lấy review theo order_id và user_id
Reviews.getByOrderAndUser = (orderId, userId, callback) => {
  const sqlString = `
    SELECT * 
    FROM reviews 
    WHERE order_id = ? AND user_id = ?
  `;
  db.query(sqlString, [orderId, userId], (err, result) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, result); // trả về danh sách review của user trong đơn hàng
  });
};
Reviews.getByOrderUserProduct = (orderId, userId, productId, callback) => {
  const sqlString = `
    SELECT r.*, u.full_name
    FROM reviews r
    LEFT JOIN users u ON r.user_id = u.user_id
    WHERE r.order_id = ? AND r.user_id = ? AND r.product_id = ?
  `;
  db.query(sqlString, [orderId, userId, productId], (err, result) => {
    if (err) return callback(err, null);
    callback(null, result[0] || null);
  });
};

module.exports = Reviews;

