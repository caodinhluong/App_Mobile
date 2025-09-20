const db = require("../common/db");

const Products = (product) => {
  this.product_id = product.product_id;
  this.category_id = product.category_id;
  this.product_name = product.product_name;
  this.description = product.description;
  this.price = product.price;
  this.image_url = product.image_url;
  this.status = product.status;
};

// Lấy tất cả sản phẩm
Products.getAll = (callback) => {
  const sql = "SELECT * FROM products";
  db.query(sql, (err, result) => {
    if (err) return callback(err);
    callback(null, result);
  });
};

// Lấy sản phẩm theo ID
Products.getById = (id, callback) => {
  const sql = "SELECT * FROM products WHERE product_id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return callback(err);
    callback(null, result[0]);
  });
};

// Thêm sản phẩm
Products.insert = (product, callback) => {
  const sql = "INSERT INTO products SET ?";
  db.query(sql, product, (err, res) => {
    if (err) return callback(err);
    callback(null, { product_id: res.insertId, ...product });
  });
};

// Cập nhật sản phẩm
Products.update = (product, id, callback) => {
  const sql = "UPDATE products SET ? WHERE product_id = ?";
  db.query(sql, [product, id], (err, res) => {
    if (err) return callback(err);
    callback(null, { message: `Cập nhật sản phẩm id=${id} thành công` });
  });
};

// Xóa sản phẩm
Products.delete = (id, callback) => {
  const sql = "DELETE FROM products WHERE product_id = ?";
  db.query(sql, [id], (err, res) => {
    if (err) return callback(err);
    callback(null, { message: `Xóa sản phẩm id=${id} thành công` });
  });
};

module.exports = Products;
