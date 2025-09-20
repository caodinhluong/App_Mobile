const O = require("../models/orders.model.js");

module.exports = {
  getAll: (req, res) => {
    O.getAll((result) => {
      res.send(result);
    });
  },

  getById: (req, res) => {
    const id = req.params.id;
    O.getById(id, (result) => {
      res.send(result);
    });
  },

  insert: (req, res) => {
    const orders = req.body;
    O.insert(orders, (result) => {
      res.send(result);
    });
  },

  update: (req, res) => {
    const orders = req.body;
    const id = req.params.id;
    O.update(orders, id, (result) => {
      res.send(result);
    });
  },

  delete: (req, res) => {
    const id = req.params.id;
    O.delete(id, (result) => {
      res.send(result);
    });
  },
};
