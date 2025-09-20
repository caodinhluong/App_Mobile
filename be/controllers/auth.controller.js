const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/users.model");

exports.register = (req, res) => {
  const { full_name, phone, password, address } = req.body;

  if (!full_name || !phone || !password) {
    return res.status(400).json({ message: "Vui lòng nhập đầy đủ thông tin bắt buộc!" });
  }

  // Kiểm tra phone tồn tại
  User.findByPhone(phone, async (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.length > 0) {
      return res.status(400).json({ message: "Số điện thoại đã tồn tại!" });
    }

    // Hash mật khẩu
    const hashedPassword = await bcrypt.hash(password, 10);

    // Tạo user
    User.createUser({ full_name, phone, password: hashedPassword, address }, (err, result) => {
      if (err) return res.status(500).json({ error: err });
      return res.status(201).json({ message: "Đăng ký thành công!" });
    });
  });
};

exports.login = (req, res) => {
  const { phone, password } = req.body;

  if (!phone || !password) {
    return res.status(400).json({ message: "Vui lòng nhập số điện thoại và mật khẩu!" });
  }

  User.findByPhone(phone, async (err, result) => {
    if (err) return res.status(500).json({ error: err });
    if (result.length === 0) return res.status(401).json({ message: "Sai số điện thoại hoặc mật khẩu!" });

    const user = result[0];

    // Kiểm tra password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Sai số điện thoại hoặc mật khẩu!" });

    // Tạo token
    const token = jwt.sign({ id: user.user_id, phone: user.phone }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });

    return res.json({
      message: "Đăng nhập thành công!",
      token,
      user: {
        id: user.user_id,
        full_name: user.full_name,
        phone: user.phone,
        address: user.address,
      },
    });
  });
};
