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

module.exports = order_items;
