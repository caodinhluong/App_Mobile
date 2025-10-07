const db = require("../common/db");

const Products = function (product) {
  this.product_id = product.product_id;
  this.category_id = product.category_id;
  this.product_name = product.product_name;
  this.description = product.description;
  this.price = product.price;
  this.image_url = product.image_url;
  this.status = product.status;
};

// ================= CRUD cơ bản =================
Products.getAll = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM products", (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

Products.getById = (id) => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM products WHERE product_id = ?", [id], (err, result) => {
      if (err) return reject(err);
      resolve(result[0]);
    });
  });
};

Products.insert = (product) => {
  return new Promise((resolve, reject) => {
    db.query("INSERT INTO products SET ?", product, (err, res) => {
      if (err) return reject(err);
      resolve({ product_id: res.insertId, ...product });
    });
  });
};

Products.update = (product, id) => {
  return new Promise((resolve, reject) => {
    db.query("UPDATE products SET ? WHERE product_id = ?", [product, id], (err, res) => {
      if (err) return reject(err);
      resolve({ message: `Cập nhật sản phẩm id=${id} thành công` });
    });
  });
};

Products.delete = (id) => {
  return new Promise((resolve, reject) => {
    db.query("DELETE FROM products WHERE product_id = ?", [id], (err, res) => {
      if (err) return reject(err);
      resolve({ message: `Xóa sản phẩm id=${id} thành công` });
    });
  });
};

// ================= Nâng cao =================
Products.getByCategory = (category_id) => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM products WHERE category_id = ?", [category_id], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

Products.searchByName = (keyword) => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM products WHERE product_name LIKE ?", [`%${keyword}%`], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

Products.getByCategoryName = (category_name) => {
  return new Promise((resolve, reject) => {
    const sql = `
      SELECT p.* 
      FROM products p
      JOIN categories c ON p.category_id = c.category_id
      WHERE c.category_name = ?
    `;
    db.query(sql, [category_name], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

module.exports = Products;
