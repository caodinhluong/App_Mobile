const express = require("express");
const router = express.Router();
const orders = require("../controllers/orders.controller");

// ================= Thống kê =================

router.get("/user/:userId", orders.getOrdersByUser);

// Doanh thu theo tháng: /orders/revenue/monthly?year=2025
router.get("/revenue/monthly", orders.getMonthlyRevenue);

// Doanh thu theo ngày trong tháng: /orders/revenue/daily?year=2025&month=9
router.get("/revenue/daily", orders.getDailyRevenue);
router.get("/user/:userId/status", orders.getOrdersByUserAndStatus);

// ================= CRUD =================
router.get("/", orders.getAll);               // Lấy tất cả đơn hàng
router.get("/:id", orders.getById);          // Lấy đơn hàng theo ID
router.get("/:id/details", orders.getOrderWithItems); // Lấy chi tiết order kèm sản phẩm
router.post("/", orders.create);             // Tạo đơn hàng mới
router.put("/:id", orders.update);           // Cập nhật đơn hàng
router.delete("/:id", orders.delete);        // Xóa đơn hàng

// ================= Nghiệp vụ =================
// Cập nhật trạng thái đơn hàng
router.patch("/:id/status", orders.updateStatus);

// Lấy danh sách đơn hàng pending
router.get("/pending/list", orders.getPendingOrders);

// Lấy danh sách đơn hàng non-pending
router.get("/non-pending/list", orders.getNonPendingOrders);

module.exports = router;
