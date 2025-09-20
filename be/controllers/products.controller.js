const P = require("../models/products.model.js");

module.exports = {
  getAll: (req, res) => {
    P.getAll((err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result);
    });
  },

  getById: (req, res) => {
    const id = req.params.id;
    P.getById(id, (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result);
    });
  },

  insert: (req, res) => {
    const product = req.body;

    // Nếu có file upload (ảnh từ Cloudinary)
    if (req.file && req.file.path) {
      product.image_url = req.file.path; // link cloudinary
    }

    P.insert(product, (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result);
    });
  },

  update: (req, res) => {
    const product = req.body;
    const id = req.params.id;

    if (req.file && req.file.path) {
      product.image_url = req.file.path;
    }

    P.update(product, id, (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result);
    });
  },

  delete: (req, res) => {
    const id = req.params.id;
    P.delete(id, (err, result) => {
      if (err) return res.status(500).send(err);
      res.json(result);
    });
  },
};
