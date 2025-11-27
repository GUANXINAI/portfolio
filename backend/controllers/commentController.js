const Comment = require('../models/Comment');
const BlogPost = require('../models/BlogPost');

// @desc    Get comments for a blog post
// @route   GET /api/blog/:postId/comments
// @access  Public
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId })
      .populate('author', 'username email')
      .sort('-createdAt');

    res.status(200).json({
      success: true,
      count: comments.length,
      data: comments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create new comment
// @route   POST /api/blog/:postId/comments
// @access  Private
exports.createComment = async (req, res) => {
  try {
    // Check if post exists
    const post = await BlogPost.findById(req.params.postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Blog post not found',
      });
    }

    const comment = await Comment.create({
      body: req.body.body,
      author: req.user.id,
      post: req.params.postId,
    });

    const populatedComment = await Comment.findById(comment._id).populate('author', 'username email');

    res.status(201).json({
      success: true,
      data: populatedComment,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
