const Order = require("../models/orders.model");
const OrderItems = require("../models/order_items.model");
const Products = require("../models/products.model");

// ================= CRUD =================

// Lấy tất cả đơn hàng
exports.getAll = (req, res) => {
  Order.getAll((err, result) => {
    if (err) return res.status(500).send({ message: "Lỗi khi lấy danh sách đơn hàng", error: err });
    res.send(result);
  });
};

// Lấy đơn hàng theo ID
exports.getById = (req, res) => {
  const order_id = req.params.id;
  Order.getById(order_id, (err, result) => {
    if (err) return res.status(500).send({ message: "Lỗi khi lấy đơn hàng", error: err });
    if (!result) return res.status(404).send({ message: `Không tìm thấy đơn hàng id = ${order_id}` });
    res.send(result);
  });
};

// Lấy chi tiết đơn hàng kèm sản phẩm
exports.getOrderWithItems = async (req, res) => {
  const order_id = req.params.id;

  Order.getById(order_id, (err, order) => {
    if (err) return res.status(500).send({ message: "Lỗi khi lấy đơn hàng", error: err });
    if (!order) return res.status(404).send({ message: `Không tìm thấy đơn hàng id = ${order_id}` });

    OrderItems.getByOrderId(order_id, async (err, items) => {
      if (err) return res.status(500).send({ message: "Lỗi khi lấy sản phẩm trong đơn", error: err });

      const detailedItems = await Promise.all(
        items.map(async (item) => {
          const product = await Products.getById(item.product_id);
          return {
            ...item,
            product_name: product?.product_name || "",
            price: item.unit_price,
          };
        })
      );

      res.send({ ...order, products: detailedItems });
    });
  });
};

// Tạo đơn hàng mới (cần cả order items)
exports.create = (req, res) => {
  console.log("==== Nhận request từ FE ====");
  console.log("orderData:", req.body.orderData);
  console.log("orderItemsData:", req.body.orderItemsData);
  console.log("==============================");

  const orderData = req.body.orderData;
  const orderItemsData = req.body.orderItemsData;

  if (!orderData || !orderItemsData) {
    return res.status(400).send({ message: "Missing orderData or orderItemsData" });
  }

  Order.create(orderData, orderItemsData, (err, result) => {
    if (err) return res.status(500).send({ message: "Lỗi khi thêm đơn hàng", error: err });
    res.status(201).send(result);
  });
};


// Cập nhật thông tin đơn hàng
exports.update = (req, res) => {
  const order_id = req.params.id;
  const orderData = req.body;

  Order.update(orderData, order_id, (err, result) => {
    if (err) return res.status(500).send({ message: "Lỗi khi cập nhật đơn hàng", error: err });
    res.send(result);
  });
};

// Xóa đơn hàng
exports.delete = (req, res) => {
  const order_id = req.params.id;
  Order.delete(order_id, (err, result) => {
    if (err) return res.status(500).send({ message: "Lỗi khi xóa đơn hàng", error: err });
    res.send(result);
  });
};

// ================= Nghiệp vụ =================

// Cập nhật trạng thái đơn hàng
exports.updateStatus = (req, res) => {
  const order_id = req.params.id;
  const { status } = req.body;

  if (!status) return res.status(400).send({ message: "Trạng thái không được để trống" });

  Order.updateStatus(order_id, status, (err, result) => {
    if (err) return res.status(500).send({ message: "Lỗi khi cập nhật trạng thái đơn hàng", error: err });
    res.send({ message: `Cập nhật trạng thái đơn hàng id = ${order_id} thành ${status} thành công`, data: result });
  });
};

// Lấy đơn hàng đang chờ xử lý
exports.getPendingOrders = (req, res) => {
  Order.getPending((err, result) => {
    if (err) return res.status(500).send({ message: "Lỗi khi lấy đơn hàng pending", error: err });
    res.send(result);
  });
};

// Lấy đơn hàng không chờ xử lý
exports.getNonPendingOrders = (req, res) => {
  Order.getNonPending((err, result) => {
    if (err) return res.status(500).send({ message: "Lỗi khi lấy đơn hàng non-pending", error: err });
    res.send(result);
  });
};

// ================= Thống kê =================

// Doanh thu theo tháng
exports.getMonthlyRevenue = (req, res) => {
  const year = parseInt(req.query.year); // dùng query param
  if (!year) return res.status(400).send({ message: "Năm không hợp lệ" });

  Order.getMonthlyRevenue(year, (err, result) => {
    if (err) return res.status(500).send({ message: "Lỗi khi lấy doanh thu theo tháng", error: err });
    res.send(result);
  });
};

// Doanh thu theo ngày trong tháng
exports.getDailyRevenue = (req, res) => {
  const year = parseInt(req.query.year);
  const month = parseInt(req.query.month);
  if (!year || !month) return res.status(400).send({ message: "Năm hoặc tháng không hợp lệ" });

  Order.getDailyRevenue(year, month, (err, result) => {
    if (err) return res.status(500).send({ message: "Lỗi khi lấy doanh thu theo ngày", error: err });
    res.send(result);
  });
};

// Lấy đơn hàng theo user_id kèm chi tiết sản phẩm
exports.getOrdersByUser = (req, res) => {
  const userId = req.params.userId;

  Order.getByUserId(userId, (err, result) => {
    if (err) return res.status(500).send({ message: "Lỗi khi lấy đơn hàng theo user", error: err });
    res.send(result);
  });
};
exports.getOrdersByUserAndStatus = (req, res) => {
  const userId = req.params.userId;
  const status = req.query.status; // trạng thái truyền qua query param

  if (!status) return res.status(400).send({ message: "Trạng thái không được để trống" });

  Order.getByUserIdAndStatus(userId, status, (err, result) => {
    if (err) return res.status(500).send({ message: "Lỗi khi lấy đơn hàng theo user và trạng thái", error: err });
    res.send(result);
  });
};