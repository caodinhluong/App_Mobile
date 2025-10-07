const U = require("../models/users.model.js");

module.exports = {
  getAll: (req, res) => {
    U.getAll((err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.send(result);
    });
  },

  getById: (req, res) => {
    const id = req.params.id;
    U.getById(id, (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.send(result);
    });
  },

  insert: (req, res) => {
    const users = req.body;
    U.insert(users, (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.send(result);
    });
  },

  update: (req, res) => {
    const users = req.body;
    const id = req.params.id;
    U.update(users, id, (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.send(result);
    });
  },

  delete: (req, res) => {
    const id = req.params.id;
    U.delete(id, (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.send(result);
    });
  },

  // ✅ Cập nhật thông tin cá nhân (không đổi mật khẩu)
 updateProfile: (req, res) => {
  const id = req.params.id;
  const data = req.body;

  U.updateProfile(data, id, (err, updatedUser) => {
    if (err) return res.status(500).send(err);
    res.json(updatedUser); // ✅ trả về object user mới
  });
},


  // ✅ Đổi mật khẩu
  changePassword: (req, res) => {
    const id = req.params.id;
    const { password } = req.body;
    U.changePassword(id, password, (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.send(result);
    });
  },
};
