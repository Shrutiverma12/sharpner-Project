import { Post, Comment } from '../models/associations.js';

// ADD COMMENT
export const addComment = async (req, res) => {
  try {
    const { postId } = req.params;
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        message: 'Comment cannot be empty',
      });
    }

    const post = await Post.findByPk(postId);

    if (!post) {
      return res.status(404).json({
        message: 'Post not found',
      });
    }

    const comment = await Comment.create({
      text: text.trim(),
      postId,
    });

    return res.status(201).json({
      message: 'Comment added successfully',
      comment,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
