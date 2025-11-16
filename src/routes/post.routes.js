const express = require("express");
const multer = require("multer");
const authMiddleware = require("../middleware/auth.middleware");

const { postController } = require("../controller/post.controller");
const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });
router.post("/post", authMiddleware, upload.single("image"), postController);

module.exports = router;
