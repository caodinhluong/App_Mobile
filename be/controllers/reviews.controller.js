const R = require("../models/reviews.model.js");

module.exports = {
  getAll: (req, res) => {
    R.getAll((result) => {
      res.send(result);
    });
  },

  getById: (req, res) => {
    const id = req.params.id;
    R.getById(id, (result) => {
      res.send(result);
    });
  },

  insert: (req, res) => {
    const reviews = req.body;
    R.insert(reviews, (result) => {
      res.send(result);
    });
  },

  update: (req, res) => {
    const reviews = req.body;
    const id = req.params.id;
    R.update(reviews, id, (result) => {
      res.send(result);
    });
  },

  delete: (req, res) => {
    const id = req.params.id;
    R.delete(id, (result) => {
      res.send(result);
    });
  },
};
