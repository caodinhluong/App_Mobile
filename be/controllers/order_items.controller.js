const O = require("../models/order_items.model.js");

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
    const order_items = req.body;
    O.insert(order_items, (result) => {
      res.send(result);
    });
  },

  update: (req, res) => {
    const order_items = req.body;
    const id = req.params.id;
    O.update(order_items, id, (result) => {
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
