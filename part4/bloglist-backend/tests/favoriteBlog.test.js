const {test, describe} = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list-helper')
const blogs = require('../data/mock-blogs.json')

describe('favorite blog', () => {
  const mostLikedBlog = {
    _id: "5a422b3a1b54a676234d17f9",
    title: "Canonical string reduction",
    author: "Edsger W. Dijkstra",
    url: "http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html",
    likes: 12,
    __v: 0
  }

  test('most liked of 6 mock blog posts', () => {
    const result = listHelper.favouriteBlog(blogs)
    assert.deepStrictEqual(result, mostLikedBlog)
  })

  test('of empty array', () => {
    const result = listHelper.favouriteBlog([])
    assert.deepStrictEqual(result, {})
  })
})