const db = require("../common/db");
const discounts = (discounts) => {
this.discount_id = discounts.discount_id;
this.code = discounts.code;
this.description = discounts.description;
this.discount_type = discounts.discount_type;
this.value = discounts.value;
this.start_date = discounts.start_date;
this.end_date = discounts.end_date;
};
discounts.getById = (id, callback) => {
  const sqlString = "SELECT * FROM discounts WHERE id = ? ";
  db.query(sqlString, id, (err, result) => {
    if (err) {
      return callback(err);
    }
    callback(result);
  });
};

discounts.getAll = (callback) => {
  const sqlString = "SELECT * FROM discounts ";
  db.query(sqlString, (err, result) => {
    if (err) {
      return callback(err);
    }
    callback(result);
  });
};

discounts.insert = (discounts, callBack) => {
  const sqlString = "INSERT INTO discounts SET ?";
  db.query(sqlString, discounts, (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack({ id: res.insertId, ...discounts });
  });
};

discounts.update = (discounts, id, callBack) => {
  const sqlString = "UPDATE discounts SET ? WHERE id = ?";
  db.query(sqlString, [discounts, id], (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack("cập nhật nhân viên id = " + id + " thành công");
  });
};

discounts.delete = (id, callBack) => {
  db.query("DELETE FROM discounts WHERE id = ?", id, (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack("xóa nhân viên id = " + id + " thành công");
  });
};

module.exports = discounts;
