import Post from "../models/Post.js";

export const createPost = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required",
      });
    }

    const post = await Post.create({
      title,
      content,
      author: req.user,
    });
    res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    next(error);
  }
};

export const getPost = async (req, res, next) => {
  try {
    const post = await Post.find().populate("author", "name email");

    res.status(200).json({
      post,
    });
  } catch (error) {
    next(error);
  }
};

export const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }
    // Check ownership
    if (post.author.toString() !== req.user.toString()) {
      return res.status(403).json({
        message: "You can only update your own post",
      });
    }
    const { title, content } = req.body;

    if (!title && !content) {
      return res.status(400).json({
        message: "Nothing to update",
      });
    }

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      {
        title: title,
        content: content,
      },
      { new: true },
    ).populate("author", "name email");

    res.status(200).json({
      message: "Post updated successfully",
      post: updatedPost,
    });
  } catch (error) {
    next(error);
  }
};
