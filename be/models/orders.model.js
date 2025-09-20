const db = require("../common/db");
const orders = (orders) => {
this.order_id = orders.order_id;
this.user_id = orders.user_id;
this.customer_name = orders.customer_name;
this.customer_phone = orders.customer_phone;
this.customer_address = orders.customer_address;
this.total_amount = orders.total_amount;
this.status = orders.status;
this.payment_method = orders.payment_method;
this.created_at = orders.created_at;
};
orders.getById = (id, callback) => {
  const sqlString = "SELECT * FROM orders WHERE id = ? ";
  db.query(sqlString, id, (err, result) => {
    if (err) {
      return callback(err);
    }
    callback(result);
  });
};

orders.getAll = (callback) => {
  const sqlString = "SELECT * FROM orders ";
  db.query(sqlString, (err, result) => {
    if (err) {
      return callback(err);
    }
    callback(result);
  });
};

orders.insert = (orders, callBack) => {
  const sqlString = "INSERT INTO orders SET ?";
  db.query(sqlString, orders, (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack({ id: res.insertId, ...orders });
  });
};

orders.update = (orders, id, callBack) => {
  const sqlString = "UPDATE orders SET ? WHERE id = ?";
  db.query(sqlString, [orders, id], (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack("cập nhật nhân viên id = " + id + " thành công");
  });
};

orders.delete = (id, callBack) => {
  db.query("DELETE FROM orders WHERE id = ?", id, (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack("xóa nhân viên id = " + id + " thành công");
  });
};

module.exports = orders;
