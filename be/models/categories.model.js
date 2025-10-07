const db = require("../common/db");

const Categories = function (categories) {
  this.category_id = categories.category_id;
  this.category_name = categories.category_name;
};

// Lấy danh mục theo ID
Categories.getById = (category_id, callback) => {
  const sqlString = "SELECT * FROM categories WHERE category_id = ?";
  db.query(sqlString, [category_id], (err, result) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, result[0]); // Trả về bản ghi đầu tiên (nếu có)
  });
};

// Lấy tất cả danh mục
Categories.getAll = (callback) => {
  const sqlString = "SELECT * FROM categories";
  db.query(sqlString, (err, result) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, result);
  });
};

// Thêm danh mục mới
Categories.insert = (categories, callback) => {
  const sqlString = "INSERT INTO categories SET ?";
  db.query(sqlString, categories, (err, res) => {
    if (err) {
      return callback(err, null);
    }
    callback(null, { category_id: res.insertId, ...categories });
  });
};

// Cập nhật danh mục
Categories.update = (categories, category_id, callback) => {
  const sqlString = "UPDATE categories SET ? WHERE category_id = ?";
  db.query(sqlString, [categories, category_id], (err, res) => {
    if (err) {
      return callback(err, null);
    }
    if (res.affectedRows === 0) {
      return callback(new Error("Không tìm thấy danh mục với category_id = " + category_id), null);
    }
    callback(null, { message: `Cập nhật danh mục với category_id = ${category_id} thành công` });
  });
};

// Xóa danh mục
Categories.delete = (category_id, callback) => {
  const sqlString = "DELETE FROM categories WHERE category_id = ?";
  db.query(sqlString, [category_id], (err, res) => {
    if (err) {
      return callback(err, null);
    }
    if (res.affectedRows === 0) {
      return callback(new Error("Không tìm thấy danh mục với category_id = " + category_id), null);
    }
    callback(null, { message: `Xóa danh mục với category_id = ${category_id} thành công` });
  });
};

module.exports = Categories;