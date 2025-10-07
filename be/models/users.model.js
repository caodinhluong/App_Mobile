const db = require("../common/db");

const Users = function (users) {
  this.user_id = users.user_id;
  this.full_name = users.full_name;
  this.phone = users.phone;
  this.password = users.password;
  this.address = users.address;
};

// ================= CRUD =================

// Lấy theo ID
Users.getById = (id, callback) => {
  const sqlString = "SELECT * FROM users WHERE user_id = ? ";
  db.query(sqlString, id, (err, result) => {
    if (err) return callback(err);
    callback(null, result[0]); // trả về 1 user
  });
};

// Lấy tất cả
Users.getAll = (callback) => {
  const sqlString = "SELECT * FROM users";
  db.query(sqlString, (err, result) => {
    if (err) return callback(err);
    callback(null, result);
  });
};

// Thêm user
Users.insert = (userData, callback) => {
  const sqlString = "INSERT INTO users SET ?";
  db.query(sqlString, userData, (err, res) => {
    if (err) return callback(err);
    callback(null, { id: res.insertId, ...userData });
  });
};

// Cập nhật toàn bộ
Users.update = (userData, id, callback) => {
  const sqlString = "UPDATE users SET ? WHERE user_id = ?";
  db.query(sqlString, [userData, id], (err, res) => {
    if (err) return callback(err);
    callback(null, "Cập nhật user id = " + id + " thành công");
  });
};

// Xóa
Users.delete = (id, callback) => {
  db.query("DELETE FROM users WHERE user_id = ?", id, (err, res) => {
    if (err) return callback(err);
    callback(null, "Xóa user id = " + id + " thành công");
  });
};

// ================= AUTH =================

// Lấy user theo phone
Users.findByPhone = (phone, callback) => {
  db.query("SELECT * FROM users WHERE phone = ? LIMIT 1", [phone], (err, results) => {
    if (err) return callback(err, null);
    return callback(null, results); // results luôn là array
  });
};

Users.createUser = (userData, callback) => {
  const sql = "INSERT INTO users (full_name, phone, password, address) VALUES (?, ?, ?, ?)";
  db.query(sql, [userData.full_name, userData.phone, userData.password, userData.address], (err, res) => {
    if (err) return callback(err, null);
    return callback(null, res);
  });
};

// ================= CUSTOM METHODS =================

// 1. Cập nhật thông tin cá nhân (không đổi mật khẩu)
Users.updateProfile = (userData, id, callback) => {
  const sqlString = "UPDATE users SET ? WHERE user_id = ?";
  db.query(sqlString, [userData, id], (err, res) => {
    if (err) return callback(err);

    // Sau khi update, lấy lại user mới nhất
    Users.getById(id, (err2, updatedUser) => {
      if (err2) return callback(err2);
      callback(null, updatedUser); // ✅ trả về user object đầy đủ
    });
  });
};

// 2. Đổi mật khẩu
Users.changePassword = (id, newPassword, callback) => {
  const sql = "UPDATE users SET password = ? WHERE user_id = ?";
  db.query(sql, [newPassword, id], (err, res) => {
    if (err) return callback(err, null);
    return callback(null, { message: "Đổi mật khẩu thành công" });
  });
};

module.exports = Users;
