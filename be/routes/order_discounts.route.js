var express = require('express');
var router = express.Router();
const order_discountsController = require("../controllers/order_discounts.controller");

router.get('/', order_discountsController.getAll);
router.get('/:id', order_discountsController.getById);
router.post('/', order_discountsController.insert);
router.put('/:id', order_discountsController.update);
router.delete('/:id', order_discountsController.delete);

module.exports = router;
