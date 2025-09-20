var express = require('express');
var router = express.Router();
const discountsController = require("../controllers/discounts.controller");

router.get('/', discountsController.getAll);
router.get('/:id', discountsController.getById);
router.post('/', discountsController.insert);
router.put('/:id', discountsController.update);
router.delete('/:id', discountsController.delete);

module.exports = router;
