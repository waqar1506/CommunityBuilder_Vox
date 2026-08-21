const Comment = require("../models/Comment")
const Post = require("../models/Post")
const addComment = async (req,res) =>{
    try{
        const { content } = req.body;
        const { postId } = req.params;

        if(!content){
            return res.status(400).json({
                message:"Comment contentis required"
            })
        }
        const post = await Post.findById(postId)
        if(!post){
            return res.status(404).json({
                message:"Post not found"
            })
        }
        const comment = await Comment.create({
            content,author:req.user.userId,
            post:postId
        })
        res.status(201).json({
            message:"Comment added successfully",
            comment
        })
    }catch(err){
        res.status(500).json({
            message:"Server Error",
            error: err.message
        })
    }
}

const getComment = async (req,res) =>{
    try{
        const { postId } = req.params;
        const comments = await Comment.find({
            post:postId
        })
            .populate("author","name")
            .sort({createdBy:-1})
        res.status(200).json(comments)
    }catch(err){
        res.status(500).json({
            message:"Server Error",
            error:err.message
        })
    }
}

const deleteComment = async (req,res) =>{
    try{
        const comment = await Comment.findById(req.params.id);

        if (!comment) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        // Check ownership
        if (comment.author.toString() !== req.user.userId) {
            return res.status(403).json({
                message: "You are not allowed to delete this comment"
            });
        }

        await Comment.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Comment deleted successfully"
        });

    }catch(err){
        res.status(500).json({
            message:"Server Error",
            error: err.message
        })
    }
}

module.exports = {
    addComment,getComment,deleteComment
}