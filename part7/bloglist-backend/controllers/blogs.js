const jwt = require("jsonwebtoken");
const blogsRouter = require("express").Router();
const Blog = require("../models/blogs");
const User = require("../models/users");
const authHelper = require('../utils/auth-helper')

blogsRouter.get("/", async (req, res) => {
  const blogs = await Blog.find({})
    .populate('user', {username: 1, name: 1})
  res.json(blogs)
})

blogsRouter.get('/:id', async (req, res) => {
  const blogId = req.params.id
  const blog = await Blog.findById(blogId)
  if (blog) {
    res.json(blog)
  } else {
    res.status(404).end()
  }
})

blogsRouter.post("/", async (req, res) => {
  const {title, author, url, likes} = req.body
  const decodedToken = jwt.verify(authHelper.getTokenFrom(req), process.env.JWT_SECRET)
  if (!decodedToken.id) {
    return res.status(401).json({error: 'Invalid token'})
  }
  const user = await User.findById(decodedToken.id)
  if (!user) {
    return res.status(400).json({error: 'user ID missing or not valid'})
  }

  if (!title || !url) {
    return res.status(400).json({error: "Title and url are required"}).end()
  }

  const blog = new Blog({
    title: title,
    author: author,
    url: url,
    likes: likes || 0,
    user: user.id
  })

  const savedBlog = await blog.save()
  user.blogs = user.blogs.concat(savedBlog.id)
  await user.save()

  const resultBlog = await Blog.findById(savedBlog.id).populate('user', {username: 1, name: 1})
  res.status(201).json(resultBlog)
})

blogsRouter.post('/:id/comments', async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate('user', {username: 1, name: 1})
  const {comment} = req.body
  if (!blog) {
    return res.status(404).json({error: 'blog not found'}).end()
  }
  blog.comments.push({body: comment})
  await blog.save()
  res.status(201).json(blog)
})

blogsRouter.get('/:id/comments', async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate('user', {username: 1, name: 1})
  if (!blog) {
    return res.status(404).json({error: 'blog not found'}).end()
  }
  res.status(200).json(blog)
})

blogsRouter.delete('/:id', async (req, res) => {
  const blogId = req.params.id
  const decodedToken = jwt.verify(authHelper.getTokenFrom(req), process.env.JWT_SECRET)
  if (!decodedToken.id) {
    return res.status(401).json({error: 'Invalid token'})
  }
  const user = await User.findById(decodedToken.id)
  if (!user) {
    return res.status(400).json({error: 'user ID missing or not valid'})
  }
  const blog = await Blog.findById(blogId)
  if (blog.user.toString() !== user._id.toString()) {
    return res.status(401).json({error: 'Only creator can remove a blog'})
  }
  await Blog.findByIdAndDelete(blogId)
  res.status(204).json({message: "blog has been deleted"}).end()
})

blogsRouter.put("/:id", async (req, res) => {
  const {title, author, url, likes} = req.body
  const blogId = req.params.id

  const decodedToken = jwt.verify(authHelper.getTokenFrom(req), process.env.JWT_SECRET)
  if (!decodedToken.id) {
    return res.status(401).json({error: 'Invalid token'})
  }
  const user = await User.findById(decodedToken.id)
  if (!user) {
    return res.status(400).json({error: 'user ID missing or not valid'})
  }

  const blog = await Blog.findById(blogId)

  if (!blog) {
    return res.status(404).end()
  }

  blog.title = title ? title : blog.title
  blog.author = author ? author : blog.author
  blog.url = url ? url : blog.url
  blog.likes = likes !== undefined ? likes : blog.likes

  const updatedBlog = await blog.save()
  const resultBlog = await Blog.findById(updatedBlog.id).populate('user', {username: 1, name: 1})
  res.json(resultBlog)
})

module.exports = blogsRouter