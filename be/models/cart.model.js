const db = require("../common/db");

// ====== MODEL Cart ======
const Cart = function (cart) {
  this.cart_id = cart.cart_id;
  this.user_id = cart.user_id;
  this.created_at = cart.created_at;
};

// Lấy giỏ hàng theo user_id
Cart.getByUserId = (user_id, callback) => {
  const sqlString = `
    SELECT c.cart_id, ci.cart_item_id, ci.product_id, p.product_name, p.price, ci.quantity,
           (p.price * ci.quantity) AS total_price, p.image_url
    FROM carts c
    LEFT JOIN cart_items ci ON c.cart_id = ci.cart_id
    LEFT JOIN products p ON ci.product_id = p.product_id
    WHERE c.user_id = ?`;
  db.query(sqlString, [user_id], (err, result) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, result);
  });
};

// Tạo giỏ hàng mới cho user (nếu chưa có)
Cart.createForUser = (user_id, callback) => {
  const sqlString = "INSERT INTO carts (user_id) VALUES (?)";
  db.query(sqlString, [user_id], (err, res) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, { cart_id: res.insertId, user_id });
  });
};

// Thêm sản phẩm vào giỏ hàng
Cart.addItem = (cart_id, product_id, quantity, callback) => {
  const checkSql = "SELECT * FROM cart_items WHERE cart_id = ? AND product_id = ?";
  db.query(checkSql, [cart_id, product_id], (err, result) => {
    if (err) return callback(err, null);

    if (result.length > 0) {
      // Nếu sản phẩm đã có thì cập nhật số lượng
      const updateSql = "UPDATE cart_items SET quantity = quantity + ? WHERE cart_id = ? AND product_id = ?";
      db.query(updateSql, [quantity, cart_id, product_id], (err2, res2) => {
        if (err2) return callback(err2, null);
        callback(null, { message: "Cập nhật số lượng sản phẩm thành công" });
      });
    } else {
      // Nếu chưa có thì thêm mới
      const insertSql = "INSERT INTO cart_items (cart_id, product_id, quantity) VALUES (?, ?, ?)";
      db.query(insertSql, [cart_id, product_id, quantity], (err3, res3) => {
        if (err3) return callback(err3, null);
        callback(null, { cart_item_id: res3.insertId, cart_id, product_id, quantity });
      });
    }
  });
};

// Cập nhật số lượng sản phẩm trong giỏ hàng
Cart.updateItem = (cart_id, product_id, quantity, callback) => {
  const sqlString = "UPDATE cart_items SET quantity = ? WHERE cart_id = ? AND product_id = ?";
  db.query(sqlString, [quantity, cart_id, product_id], (err, res) => {
    if (err) return callback(err, null);
    if (res.affectedRows === 0) {
      return callback(new Error("Không tìm thấy sản phẩm trong giỏ hàng"), null);
    }
    callback(null, { message: "Cập nhật số lượng thành công" });
  });
};

// Xóa sản phẩm khỏi giỏ hàng
Cart.removeItem = (cart_id, product_id, callback) => {
  const sqlString = "DELETE FROM cart_items WHERE cart_id = ? AND product_id = ?";
  db.query(sqlString, [cart_id, product_id], (err, res) => {
    if (err) return callback(err, null);
    if (res.affectedRows === 0) {
      return callback(new Error("Không tìm thấy sản phẩm trong giỏ hàng"), null);
    }
    callback(null, { message: "Xóa sản phẩm khỏi giỏ hàng thành công" });
  });
};

// Xóa toàn bộ giỏ hàng
Cart.clear = (cart_id, callback) => {
  const sqlString = "DELETE FROM cart_items WHERE cart_id = ?";
  db.query(sqlString, [cart_id], (err, res) => {
    if (err) return callback(err, null);
    callback(null, { message: "Đã xóa toàn bộ giỏ hàng" });
  });
};

module.exports = Cart;
