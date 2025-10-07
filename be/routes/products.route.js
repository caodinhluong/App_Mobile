const express = require("express");
const router = express.Router();
const products = require("../controllers/products.controller");
const uploadCloud = require("../middlewares/uploadCloud");

router.get("/category-name/:category_name", products.getByCategoryName);

// Lấy sản phẩm theo danh mục (đặt trước :id)
router.get("/category/:category_id", products.getByCategory);

// Tìm kiếm sản phẩm theo tên (query string)
router.get("/search", products.searchByName);

// ================= CRUD =================
router.get("/", products.getAll);                     // Lấy tất cả sản phẩm
router.get("/:id", products.getById);                // Lấy sản phẩm theo ID
router.post("/", uploadCloud.single("image"), products.insert);   // Thêm sản phẩm
router.put("/:id", uploadCloud.single("image"), products.update); // Cập nhật sản phẩm
router.delete("/:id", products.delete);              // Xóa sản phẩm

module.exports = router;
