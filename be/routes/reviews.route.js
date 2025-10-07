const express = require("express");
const router = express.Router();
const reviewsController = require("../controllers/reviews.controller");

// Lấy tất cả review của 1 sản phẩm
router.get("/product/:productId", reviewsController.getByProductId);
router.get(
    "/order/:orderId/user/:userId/product/:productId",
    reviewsController.getByOrderUserProduct
);

router.get("/order/:orderId/user/:userId", reviewsController.getByOrderAndUser);

// CRUD review
router.get("/", reviewsController.getAll);
router.get("/:id", reviewsController.getById);
router.post("/", reviewsController.insert);
router.put("/:id", reviewsController.update);
router.delete("/:id", reviewsController.delete);

module.exports = router;
