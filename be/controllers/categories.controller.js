const C = require("../models/categories.model.js");

module.exports = {
  getAll: (req, res) => {
    C.getAll((err, result) => {
      if (err) {
        res.status(500).send({ message: err.message || "Lỗi khi lấy categories" });
      } else {
        res.send(result);
      }
    });
  },

  getById: (req, res) => {
    const id = req.params.id;
    C.getById(id, (err, result) => {
      if (err) {
        res.status(500).send({ message: err.message || "Lỗi khi lấy category" });
      } else {
        res.send(result);
      }
    });
  },

  insert: (req, res) => {
    const categories = req.body;
    C.insert(categories, (err, result) => {
      if (err) {
        res.status(500).send({ message: err.message || "Lỗi khi thêm category" });
      } else {
        res.send(result);
      }
    });
  },

  update: (req, res) => {
    const categories = req.body;
    const id = req.params.id;
    C.update(categories, id, (err, result) => {
      if (err) {
        res.status(500).send({ message: err.message || "Lỗi khi cập nhật category" });
      } else {
        res.send(result);
      }
    });
  },

  delete: (req, res) => {
    const id = req.params.id;
    C.delete(id, (err, result) => {
      if (err) {
        res.status(500).send({ message: err.message || "Lỗi khi xóa category" });
      } else {
        res.send(result);
      }
    });
  },
};
