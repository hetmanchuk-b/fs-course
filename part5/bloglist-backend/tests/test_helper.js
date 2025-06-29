const Blog = require('../models/blogs')
const User = require('../models/users')

const initialBlogs = [
  {
    title: 'Cool blog site',
    author: 'vasya228',
    url: 'https://www.google.com',
    likes: 999
  },
  {
    title: 'Cool blog site2',
    author: 'vasiliy_999',
    url: 'https://www.google.com',
    likes: 101
  }
]

const initialUsers = [
  {
    username: "username",
    name: "Ivan Pidorasovich",
    password: 'password'
  },
  {
    username: "testusername",
    name: "Ahmed Ahmedovich",
    password: 'password1'
  }
]

const nonExistingId = async () => {
  const blog = new Blog({
    title: 'willremovethissoon',
    author: 'willremovethissoon',
    url: 'https://www.willremovethissoon.com',
    likes: 0
  })
  await blog.save()
  await blog.deleteOne()

  return blog.id.toString()
}

const usersInDb = async () => {
  const users = await User.find({})
  return users.map((user) => user.toJSON())
}

const nonExistingUserId = async () => {
  const user = new User({
    username: 'willremovethissoon',
    password: 'willremovethissoon',
    name: 'willremovethissoon',
  })
  await user.save()
  await user.deleteOne()

  return user.id.toString()
}

const blogsInDb = async () => {
  const blogs = await Blog.find({})
  return blogs.map((blog) => blog.toJSON())
}

module.exports = {
  initialBlogs,
  nonExistingId,
  blogsInDb,
  usersInDb,
  nonExistingUserId,
  initialUsers
}