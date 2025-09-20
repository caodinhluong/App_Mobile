const db = require("../common/db");
const order_discounts = (order_discounts) => {
this.order_id = order_discounts.order_id;
this.discount_id = order_discounts.discount_id;
};
order_discounts.getById = (id, callback) => {
  const sqlString = "SELECT * FROM order_discounts WHERE id = ? ";
  db.query(sqlString, id, (err, result) => {
    if (err) {
      return callback(err);
    }
    callback(result);
  });
};

order_discounts.getAll = (callback) => {
  const sqlString = "SELECT * FROM order_discounts ";
  db.query(sqlString, (err, result) => {
    if (err) {
      return callback(err);
    }
    callback(result);
  });
};

order_discounts.insert = (order_discounts, callBack) => {
  const sqlString = "INSERT INTO order_discounts SET ?";
  db.query(sqlString, order_discounts, (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack({ id: res.insertId, ...order_discounts });
  });
};

order_discounts.update = (order_discounts, id, callBack) => {
  const sqlString = "UPDATE order_discounts SET ? WHERE id = ?";
  db.query(sqlString, [order_discounts, id], (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack("cập nhật nhân viên id = " + id + " thành công");
  });
};

order_discounts.delete = (id, callBack) => {
  db.query("DELETE FROM order_discounts WHERE id = ?", id, (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack("xóa nhân viên id = " + id + " thành công");
  });
};

module.exports = order_discounts;
