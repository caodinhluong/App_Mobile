const db = require("../common/db");
const users = (users) => {
this.user_id = users.user_id;
this.full_name = users.full_name;
this.phone = users.phone;
this.password = users.password;
this.address = users.address;
};
users.getById = (id, callback) => {
  const sqlString = "SELECT * FROM users WHERE id = ? ";
  db.query(sqlString, id, (err, result) => {
    if (err) {
      return callback(err);
    }
    callback(result);
  });
};

users.getAll = (callback) => {
  const sqlString = "SELECT * FROM users ";
  db.query(sqlString, (err, result) => {
    if (err) {
      return callback(err);
    }
    callback(result);
  });
};

users.insert = (users, callBack) => {
  const sqlString = "INSERT INTO users SET ?";
  db.query(sqlString, users, (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack({ id: res.insertId, ...users });
  });
};

users.update = (users, id, callBack) => {
  const sqlString = "UPDATE users SET ? WHERE id = ?";
  db.query(sqlString, [users, id], (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack("cập nhật nhân viên id = " + id + " thành công");
  });
};

users.delete = (id, callBack) => {
  db.query("DELETE FROM users WHERE id = ?", id, (err, res) => {
    if (err) {
      callBack(err);
      return;
    }
    callBack("xóa nhân viên id = " + id + " thành công");
  });
};

module.exports = users;
// Lấy user theo phone
exports.findByPhone = (phone, callback) => {
  db.query("SELECT * FROM users WHERE phone = ? LIMIT 1", [phone], callback);
};

// Thêm user mới
exports.createUser = (userData, callback) => {
  const sql = "INSERT INTO users (full_name, phone, password, address) VALUES (?, ?, ?, ?)";
  db.query(sql, [userData.full_name, userData.phone, userData.password, userData.address], callback);
};