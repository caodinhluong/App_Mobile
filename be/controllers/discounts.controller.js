const D = require("../models/discounts.model.js");

module.exports = {
  getAll: (req, res) => {
    D.getAll((result) => {
      res.send(result);
    });
  },

  getById: (req, res) => {
    const id = req.params.id;
    D.getById(id, (result) => {
      res.send(result);
    });
  },

  insert: (req, res) => {
    const discounts = req.body;
    D.insert(discounts, (result) => {
      res.send(result);
    });
  },

  update: (req, res) => {
    const discounts = req.body;
    const id = req.params.id;
    D.update(discounts, id, (result) => {
      res.send(result);
    });
  },

  delete: (req, res) => {
    const id = req.params.id;
    D.delete(id, (result) => {
      res.send(result);
    });
  },
};
