const express = require("express");

const router = express.Router();

const { createPost,getAllPosts,getSinglePost,deletePost,likePost } = require("../controllers/postController");

const protect = require("../middleware/authMiddleWare");

router.get("/",getAllPosts)
router.get("/:id",getSinglePost)
router.post("/", protect, createPost);
router.delete("/:id",protect,deletePost);
router.post("/:id/like",protect,likePost)
module.exports = router;