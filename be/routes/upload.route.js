const express = require("express");
const router = express.Router();
const uploadCloud = require("../middlewares/uploadCloud");

// API upload nhiều ảnh
router.post("/", uploadCloud.array("images", 10), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ message: "Không có file nào được upload!" });
  }

  // Lấy danh sách link ảnh trả về
  const images = req.files.map(file => ({
    url: file.path,         // link ảnh trực tuyến
    public_id: file.filename // id trên Cloudinary
  }));

  res.json({
    message: "Upload ảnh thành công",
    count: images.length,
    images: images
  });
});

module.exports = router;
