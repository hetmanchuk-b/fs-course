const {describe, test, after, beforeEach} = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const Blog = require('../models/blogs')
const app = require('../app')
const {initialBlogs, nonExistingId, blogsInDb} = require("./test_helper");

const api = supertest(app)

describe('blog api', () => {
  beforeEach(async () => {
    await Blog.deleteMany({})
    await Blog.insertMany(initialBlogs)
  })

  test('all blogs are returned', async () => {
    const response = await api.get('/api/blogs')
    assert.strictEqual(response.body.length, initialBlogs.length)
  })

  describe('valid format', () => {
    test('blog _id transformed to id', async () => {
      const response = await api.get('/api/blogs')
      const firstBlog = response.body[0]
      assert.strictEqual(Object.keys(firstBlog).indexOf('_id'), -1)
      assert.strictEqual(Object.keys(firstBlog).includes('id'), true)
    })

    test('blogs are returned as json', async () => {
      await api
        .get('/api/blogs')
        .expect(200)
        .expect('Content-Type', /application\/json/)
    })
  })

  describe('viewing a specific blog', () => {
    test('fails with status code 404 if blog does not exist', async () => {
      const validNonExistingId = await nonExistingId()
      await api.get(`/api/blogs/${validNonExistingId}`).expect(404)
    })
    test('fails with status code 400 if id in invalid', async () => {
      const invalidId = 'invalidId'
      await api.get(`/api/blogs/${invalidId}`).expect(400)
    })
  })

  describe('adding a new blog', () => {
    test('a valid blog can be added', async () => {
      const newBlog = {
        title: 'valid_blog',
        author: 'valid_blog',
        url: 'https://www.valid_blog.com',
        likes: 0
      }

      await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

      const response = await api.get('/api/blogs')
      const titles = response.body.map((blog) => blog.title)
      assert.strictEqual(response.body.length, initialBlogs.length + 1)
      assert(titles.includes('valid_blog'))
    })

    test('returns BAD REQUEST if the title or url are missing', async () => {
      const newBlogWithoutTitle = {
        author: 'invalid_blog',
        url: 'https://www.invalid_blog.com',
      }
      const newBlogWithoutUrl = {
        title: 'invalid_blog',
        author: 'invalid_blog',
      }
      await api
        .post('/api/blogs')
        .send(newBlogWithoutTitle)
        .expect(400)
      await api
        .post('/api/blogs')
        .send(newBlogWithoutUrl)
        .expect(400)
    })

    test('sets likes to 0 if likes property is missing', async () => {
      const newBlog = {
        title: 'valid_blog',
        author: 'valid_blog',
        url: 'https://www.valid_blog.com',
      }

      const createdPost = await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

      assert.strictEqual(createdPost.body.likes, 0)
    })
  })

  describe('updating of a blog', () => {
    test('title', async () => {
      const blogsAtStart = await blogsInDb()
      const updatedBlog = await api.put(`/api/blogs/${blogsAtStart[0].id}`)
        .send({
          title: "Updated Title",
        })

      assert.strictEqual(updatedBlog.body.title, "Updated Title")
      assert.strictEqual(blogsAtStart[0].author, updatedBlog.body.author)
      assert.strictEqual(blogsAtStart[0].likes, updatedBlog.body.likes)
      assert.strictEqual(blogsAtStart[0].url, updatedBlog.body.url)
    })

    test('set likes to 0', async () => {
      const blogsAtStart = await blogsInDb()
      const updatedBlog = await api.put(`/api/blogs/${blogsAtStart[0].id}`)
        .send({
          likes: 0,
        })

      assert.strictEqual(updatedBlog.body.likes, 0)
    })

    test('updating of non existent blog returns status code 404', async () => {
      const invalidId = await nonExistingId()
      await api.put(`/api/blogs/${invalidId}`)
        .send({
          title: 'non_existent_blog',
          author: 'non_existent_blog',
          url: 'https://www.non_existent_blog.com',
          likes: 12
        })
        .expect(404)
    })
  })

  describe('deletion of a blog', () => {
    test('succeeds with status code 204 if id is valid', async () => {
      const blogsAtStart = await blogsInDb()
      const blogToDelete = blogsAtStart[0]

      await api.delete(`/api/blogs/${blogToDelete.id}`).expect(204)

      const blogsAtEnd = await blogsInDb()
      const titles = blogsAtEnd.map((blog) => blog.title)
      assert(!titles.includes(blogToDelete.title))
      assert.strictEqual(blogsAtEnd.length, initialBlogs.length - 1)
    })
  })
})

after(async () => {
  await mongoose.connection.close()
})