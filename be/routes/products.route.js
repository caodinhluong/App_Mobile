const express = require("express");
const router = express.Router();
const products = require("../controllers/products.controller");
const upload = require("../middlewares/uploadCloud");

// CRUD
router.get("/", products.getAll);
router.get("/:id", products.getById);
router.post("/", upload.single("image"), products.insert);
router.put("/:id", upload.single("image"), products.update);
router.delete("/:id", products.delete);

module.exports = router;
