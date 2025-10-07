// services/OrderService.js
import axios from "axios";

const API_BASE_URL = "http://localhost:3001"; // URL API thực tế

// 👉 Tạo axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// 👉 Middleware bắt lỗi chung
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error?.response?.data || error.message);
    return Promise.reject(error);
  }
);

export class OrderService {
  // Lấy tất cả đơn hàng
  getAllOrders() {
    return api.get("/orderss").then((res) => res.data);
  }

  // Lấy danh sách đơn hàng đang chờ xử lý
  getPendingOrders() {
    return api.get("/orderss/pending/list").then((res) => res.data);
  }

  // Lấy danh sách đơn hàng không chờ xử lý
  getNonPendingOrders() {
    return api.get("/orderss/non-pending/list").then((res) => res.data);
  }

  // Lấy chi tiết đơn hàng kèm sản phẩm
  getOrderDetails(orderId) {
    return api.get(`/orderss/${orderId}/details`).then((res) => res.data);
  }

  // Lấy thông tin sản phẩm theo ID
  getProductById(productId) {
    return api.get(`/productss/${productId}`).then((res) => res.data);
  }

  // Cập nhật trạng thái đơn hàng
  updateOrderStatus(orderId, status) {
    return api.patch(`/orderss/${orderId}/status`, { status }).then((res) => res.data);
  }

  // ==================== API THỐNG KÊ ====================

  // 1. Doanh thu theo tháng của một năm
  getMonthlyRevenue(year) {
    return api.get("/orderss/revenue/monthly", { params: { year } }).then((res) => res.data);
  }

  // 2. Doanh thu theo ngày trong tháng
  getDailyRevenue(year, month) {
    return api.get("/orderss/revenue/daily", { params: { year, month } }).then((res) => res.data);
  }

  // 3. Sản phẩm bán chạy nhất
  getBestSellingProducts(options = {}) {
    return api.get("/orderss/best-selling", { params: options }).then((res) => res.data);
  }

  // 4. Danh sách sản phẩm đã bán
  getSoldProductsList(options = {}) {
    return api.get("/orderss/sold-products-list", { params: options }).then((res) => res.data);
  }

  // 5. Chỉ số tổng quan
  getOverviewStats() {
    return api.get("/orderss/overview").then((res) => res.data);
  }
}

// 👉 Export instance luôn cho tiện
export const orderService = new OrderService();
