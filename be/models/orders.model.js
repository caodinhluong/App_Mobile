const db = require("../common/db");

// Constructor
const Order = function (order) {
  this.order_id = order.order_id;
  this.user_id = order.user_id;
  this.customer_name = order.customer_name;
  this.customer_phone = order.customer_phone;
  this.customer_address = order.customer_address;
  this.total_amount = order.total_amount;
  this.status = order.status;
  this.payment_method = order.payment_method;
  this.created_at = order.created_at;
};

// ================= CRUD cơ bản =================
Order.getById = (order_id, callback) => {
  const sql = "SELECT * FROM orders WHERE order_id = ?";
  db.query(sql, order_id, (err, result) => {
    if (err) return callback(err);
    callback(null, result[0] || null);
  });
};

Order.getAll = (callback) => {
  const sql = "SELECT * FROM orders";
  db.query(sql, (err, result) => {
    if (err) return callback(err);
    callback(null, result);
  });
};

Order.create = (orderData, orderItemsData, callback) => {
  if (
    !orderData.payment_method ||
    !orderData.total_amount ||
    !orderData.customer_address ||
    !orderData.customer_name ||
    !orderData.customer_phone
  ) {
    return callback(new Error("Missing required fields"));
  }
  if (!Array.isArray(orderItemsData) || orderItemsData.length === 0) {
    return callback(new Error("Order must have at least one order item"));
  }

  db.getConnection((err, connection) => {
    if (err) return callback(err);

    connection.beginTransaction((err) => {
      if (err) {
        connection.release();
        return callback(err);
      }

      // Insert order
      const orderSql = `
        INSERT INTO orders (user_id, customer_name, customer_phone, customer_address, total_amount, status, payment_method, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `;
      const orderValues = [
        orderData.user_id || null,
        orderData.customer_name,
        orderData.customer_phone,
        orderData.customer_address,
        orderData.total_amount,
        orderData.status || "pending",
        orderData.payment_method,
        orderData.created_at || new Date(),
      ];

      connection.query(orderSql, orderValues, (err, result) => {
        if (err) {
          return connection.rollback(() => { connection.release(); callback(err); });
        }

        const orderId = result.insertId;

        // Insert order_items
        const itemsSql = `
          INSERT INTO order_items (order_id, product_id, quantity, unit_price, total_price)
          VALUES ?
        `;
        const itemsValues = orderItemsData.map(item => [
          orderId,
          item.product_id,
          item.quantity,
          item.unit_price,
          item.total_price
        ]);

        connection.query(itemsSql, [itemsValues], (err) => {
          if (err) {
            return connection.rollback(() => { connection.release(); callback(err); });
          }

          connection.commit((err) => {
            if (err) return connection.rollback(() => { connection.release(); callback(err); });
            connection.release();
            callback(null, { order_id: orderId, ...orderData, items: orderItemsData });
          });
        });
      });
    });
  });
};

Order.update = (orderData, order_id, callback) => {
  const sql = "UPDATE orders SET ? WHERE order_id = ?";
  db.query(sql, [orderData, order_id], (err, result) => {
    if (err) return callback(err);
    if (result.affectedRows === 0) return callback(new Error("No order found"));
    callback(null, { message: "Order updated", order_id });
  });
};

Order.delete = (order_id, callback) => {
  db.query("DELETE FROM orders WHERE order_id = ?", order_id, (err, result) => {
    if (err) return callback(err);
    if (result.affectedRows === 0) return callback(new Error("No order found"));
    callback(null, { message: "Order deleted", order_id });
  });
};

Order.getPending = (callback) => {
  const sql = "SELECT * FROM orders WHERE status = 'pending'";
  db.query(sql, (err, result) => {
    if (err) return callback(err);
    callback(null, result);
  });
};

Order.getNonPending = (callback) => {
  const sql = "SELECT * FROM orders WHERE status != 'pending'";
  db.query(sql, (err, result) => {
    if (err) return callback(err);
    callback(null, result);
  });
};

Order.updateStatus = (order_id, newStatus, callback) => {
  if (!order_id || !newStatus) return callback(new Error("Order ID and new status required"));
  const sql = "UPDATE orders SET status = ? WHERE order_id = ?";
  db.query(sql, [newStatus, order_id], (err, result) => {
    if (err) return callback(err);
    if (result.affectedRows === 0) return callback(new Error("No order found"));
    callback(null, { order_id, status: newStatus });
  });
};

// ================= Thống kê =================

// Tổng doanh thu theo tháng của 1 năm
Order.getMonthlyRevenue = (year, callback) => {
  const sql = `
    SELECT MONTH(created_at) AS month, SUM(total_amount) AS revenue
    FROM orders
    WHERE YEAR(created_at) = ? AND status = 'completed'
    GROUP BY MONTH(created_at)
    ORDER BY month ASC
  `;
  db.query(sql, [year], (err, result) => {
    if (err) return callback(err);

    // Mảng 12 tháng, giá trị 0 nếu không có doanh thu
    const monthlyRevenue = Array.from({ length: 12 }, (_, i) => ({ month: i + 1, revenue: 0 }));
    result.forEach(row => {
      monthlyRevenue[row.month - 1].revenue = parseFloat(row.revenue);
    });

    callback(null, monthlyRevenue);
  });
};

// Tổng doanh thu theo ngày của 1 tháng
Order.getDailyRevenue = (year, month, callback) => {
  const sql = `
    SELECT DAY(created_at) AS day, SUM(total_amount) AS revenue
    FROM orders
    WHERE YEAR(created_at) = ? AND MONTH(created_at) = ? AND status = 'completed'
    GROUP BY DAY(created_at)
    ORDER BY day ASC
  `;
  db.query(sql, [year, month], (err, result) => {
    if (err) return callback(err);

    // Mảng ngày 1-31, giá trị 0 nếu không có doanh thu
    const daysInMonth = new Date(year, month, 0).getDate();
    const dailyRevenue = Array.from({ length: daysInMonth }, (_, i) => ({ day: i + 1, revenue: 0 }));
    result.forEach(row => {
      dailyRevenue[row.day - 1].revenue = parseFloat(row.revenue);
    });

    callback(null, dailyRevenue);
  });
};
Order.getByUserId = (user_id, callback) => {
  const sql = `
    SELECT o.order_id, o.user_id, o.customer_name, o.customer_phone,
       o.customer_address, o.total_amount, o.status,
       o.payment_method, o.created_at,
       oi.product_id, oi.quantity, oi.unit_price, oi.total_price,
       p.product_name, p.image_url
      FROM orders o
LEFT JOIN order_items oi ON o.order_id = oi.order_id
LEFT JOIN products p ON oi.product_id = p.product_id
WHERE o.user_id = ?
ORDER BY o.created_at DESC;
  `;

  db.query(sql, [user_id], (err, result) => {
    if (err) return callback(err);

    // Gom nhóm dữ liệu theo order_id
    const ordersMap = {};
    result.forEach(row => {
      if (!ordersMap[row.order_id]) {
        ordersMap[row.order_id] = {
          order_id: row.order_id,
          user_id: row.user_id,
          customer_name: row.customer_name,
          customer_phone: row.customer_phone,
          customer_address: row.customer_address,
          total_amount: row.total_amount,
          status: row.status,
          payment_method: row.payment_method,
          created_at: row.created_at,
          items: []
        };
      }

      ordersMap[row.order_id].items.push({
        product_id: row.product_id,
        product_name: row.product_name,
        image_url: row.image_url,
        quantity: row.quantity,
        unit_price: row.unit_price,
        total_price: row.total_price
      });
    });

    callback(null, Object.values(ordersMap));
  });
};
Order.getByUserIdAndStatus = (user_id, status, callback) => {
  const sql = `
    SELECT o.order_id, o.user_id, o.customer_name, o.customer_phone,
           o.customer_address, o.total_amount, o.status,
           o.payment_method, o.created_at,
           oi.product_id, oi.quantity, oi.unit_price, oi.total_price,
           p.product_name, p.image_url
      FROM orders o
 LEFT JOIN order_items oi ON o.order_id = oi.order_id
 LEFT JOIN products p ON oi.product_id = p.product_id
     WHERE o.user_id = ? AND o.status = ?
  ORDER BY o.created_at DESC;
  `;

  db.query(sql, [user_id, status], (err, result) => {
    if (err) return callback(err);

    // Gom nhóm dữ liệu theo order_id
    const ordersMap = {};
    result.forEach(row => {
      if (!ordersMap[row.order_id]) {
        ordersMap[row.order_id] = {
          order_id: row.order_id,
          user_id: row.user_id,
          customer_name: row.customer_name,
          customer_phone: row.customer_phone,
          customer_address: row.customer_address,
          total_amount: row.total_amount,
          status: row.status,
          payment_method: row.payment_method,
          created_at: row.created_at,
          items: []
        };
      }

      ordersMap[row.order_id].items.push({
        product_id: row.product_id,
        product_name: row.product_name,
        image_url: row.image_url,
        quantity: row.quantity,
        unit_price: row.unit_price,
        total_price: row.total_price
      });
    });

    callback(null, Object.values(ordersMap));
  });
};

module.exports = Order;
