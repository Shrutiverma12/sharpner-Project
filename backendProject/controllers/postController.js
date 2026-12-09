import { Post, Comment } from '../models/associations.js';

// CREATE POST
export const createPost = async (req, res) => {
  try {
    const { imageUrl, description } = req.body;

    if (!imageUrl || !description) {
      return res.status(400).json({
        message: 'Image URL and description are required',
      });
    }

    const parsedUrl = new URL(imageUrl);

    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      return res.status(400).json({
        message: 'Please provide a valid image URL',
      });
    }

    const post = await Post.create({
      imageUrl,
      description,
    });

    return res.status(201).json({
      message: 'Post created successfully',
      post,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};

// GET ALL POSTS WITH COMMENTS
export const getPosts = async (req, res) => {
  try {
    const posts = await Post.findAll({
      include: [
        {
          model: Comment,
          attributes: ['id', 'text', 'createdAt'],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    return res.status(200).json({
      posts,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
