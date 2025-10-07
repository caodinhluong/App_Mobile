const db = require("../common/db");
const order_items = (order_items) => {
this.order_id = order_items.order_id;
this.product_id = order_items.product_id;
this.quantity = order_items.quantity;
this.unit_price = order_items.unit_price;
this.total_price = order_items.total_price;
};
order_items.getById = (id, callback) => {
  const sqlString = "SELECT * FROM order_items WHERE id = ? ";
  db.query(sqlString, id, (err, result) => {
    if (err) {
      return callback(err);
    }
    callback(result);
  });
};

order_items.getAll = (callback) => {
  const sqlString = "SELECT * FROM order_items ";
  db.query(sqlString, (err, result) => {
    if (err) {
      return callback(err);
    }
    callback(result);
  });
};

order_items.insert = (order_items, callBack) => {
  const sqlString = "INSERT INTO order_items SET ?";
  db.query(sqlString, order_items, (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack({ id: res.insertId, ...order_items });
  });
};

order_items.update = (order_items, id, callBack) => {
  const sqlString = "UPDATE order_items SET ? WHERE id = ?";
  db.query(sqlString, [order_items, id], (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack("cập nhật nhân viên id = " + id + " thành công");
  });
};

order_items.delete = (id, callBack) => {
  db.query("DELETE FROM order_items WHERE id = ?", id, (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack("xóa nhân viên id = " + id + " thành công");
  });
};
order_items.getByOrderId = (orderId, callback) => {
  const sqlString = `
    SELECT oi.order_id, oi.product_id, oi.quantity, oi.unit_price, oi.total_price,
           p.product_name, p.image_url
    FROM order_items oi
    JOIN products p ON oi.product_id = p.product_id
    WHERE oi.order_id = ?`;
    
  db.query(sqlString, [orderId], (err, result) => {
    if (err) {
      return callback(err);
    }
    callback(null, result);
  });
};
module.exports = order_items;
