const express = require("express")
const router = express.Router()

const {
    addComment,getComment,deleteComment
} = require("../controllers/commentController")

const protect = require("../middleware/authMiddleWare")

router.get("/post/:postId",getComment)

router.post("/post/:postId",protect,addComment)

router.delete("/:id",protect,deleteComment)

module.exports = router