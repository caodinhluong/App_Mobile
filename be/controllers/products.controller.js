const Products = require("../models/products.model.js");

module.exports = {
  // ================= CRUD =================
  getAll: async (req, res) => {
    try {
      const result = await Products.getAll();
      res.json(result);
    } catch (err) {
      res.status(500).send({ message: "Lỗi khi lấy danh sách sản phẩm", error: err });
    }
  },

  getById: async (req, res) => {
    try {
      const id = req.params.id;
      const result = await Products.getById(id);
      if (!result) return res.status(404).send({ message: `Không tìm thấy sản phẩm id = ${id}` });
      res.json(result);
    } catch (err) {
      res.status(500).send({ message: "Lỗi khi lấy sản phẩm", error: err });
    }
  },

  insert: async (req, res) => {
    try {
      const product = req.body;

      if (req.file && req.file.path) {
        product.image_url = req.file.path; // link cloudinary
      }
      const result = await Products.insert(product);
      res.status(201).json(result);
    } catch (err) {
      res.status(500).send({ message: "Lỗi khi thêm sản phẩm", error: err });
    }
  },

  update: async (req, res) => {
    try {
      const product = req.body;
      const id = req.params.id;

      if (req.file && req.file.path) {
        product.image_url = req.file.path;
      }

      const result = await Products.update(product, id);
      res.json(result);
    } catch (err) {
      res.status(500).send({ message: "Lỗi khi cập nhật sản phẩm", error: err });
    }
  },

  delete: async (req, res) => {
    try {
      const id = req.params.id;
      const result = await Products.delete(id);
      res.json(result);
    } catch (err) {
      res.status(500).send({ message: "Lỗi khi xóa sản phẩm", error: err });
    }
  },

  // ================= Nâng cao =================
  getByCategory: async (req, res) => {
    try {
      const category_id = req.params.category_id;
      const result = await Products.getByCategory(category_id);
      res.json(result);
    } catch (err) {
      res.status(500).send({ message: "Lỗi khi lấy sản phẩm theo danh mục", error: err });
    }
  },

  searchByName: async (req, res) => {
    try {
      const keyword = req.query.q || ""; // ví dụ: /products/search?q=banh
      const result = await Products.searchByName(keyword);
      res.json(result);
    } catch (err) {
      res.status(500).send({ message: "Lỗi khi tìm kiếm sản phẩm", error: err });
    }
  },

  getByCategoryName: async (req, res) => {
    try {
      const category_name = req.params.category_name; // ví dụ: /products/category-name/Bánh mì
      const result = await Products.getByCategoryName(category_name);
      if (!result || result.length === 0) {
        return res.status(404).send({ message: `Không tìm thấy sản phẩm trong danh mục ${category_name}` });
      }
      res.json(result);
    } catch (err) {
      res.status(500).send({ message: "Lỗi khi lấy sản phẩm theo tên danh mục", error: err });
    }
  },
};
