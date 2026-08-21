const Post = require("../models/Post");

const createPost = async (req, res) => {
    try {
        console.log("Inside createPost");

        const { title, content } = req.body;
        if(title.length < 6){
            return res.status(400).json({
                message:"Title should have more than 5 words"
            })
        }
        if (!title || !content) {
            return res.status(400).json({
                message: "Title and content are required"
            });
        }

        console.log("Creating post...");

        const post = await Post.create({
            title,
            content,
            author: req.user.userId
        });

        console.log("Post created");

        res.status(201).json({
            message: "Post created successfully",
            post
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

const getAllPosts = async (req,res) =>{
    try{
        const posts = await Post.find()
            .populate("author","name email")
            .sort({createdAt: -1});
        res.status(200).json(posts);
    }catch(err){
        res.status(500).json({
            message:"Service Error",
            error:err.message
        })
    }
}

const getSinglePost = async (req,res) =>{
    try{
        const post = await Post.findById(req.params.id)
            .populate("author","name email")

        if(!post){
            return res.status(404).json({
                message:"Post not found"
            })
        }
        res.status(200).json(post)
    }catch(err){
        res.status(500).json({
            message:"Server Error",
            error: err.message
        })
    }
}
const deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }

        // Check if logged-in user is the owner
        if (post.author.toString() !== req.user.userId) {
            return res.status(403).json({
                message: "You are not allowed to delete this post"
            });
        }

        await Post.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Post deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

const likePost = async (req,res)=>{
    try{
        const post = await Post.findById(req.params.id);
        if(!post){
            return res.status(404).json({
                message:"Post not found"
            })
        }

        const userId = req.user.userId;

        const alreadyLiked = post.likes.some(
            (id)=>id.toString() === userId
        );
        if(alreadyLiked){
            post.likes = post.likes.filter(
                (id) =>id.toString() !== userId
            )
            await post.save()

            return res.status(200).json({
                message:"Post unliked",
                likes:post.likes.length
            })
        }
        post.likes.push(userId)

        await post.save();

        res.status(200).json({
            message:"Post Liked",
            likes: post.likes.length
        })
    }catch(err){
        res.status(500).json({
            message:"Server Error",
            error:err.message
        })
    }
}
module.exports = {
    createPost,getAllPosts,getSinglePost,deletePost,likePost
};