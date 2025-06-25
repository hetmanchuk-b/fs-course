const {test, describe} = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list-helper')
const blogs = require('../data/mock-blogs.json')

describe('most blogs author', () => {
  const mostBlogsAuthor = {
    author: "Robert C. Martin",
    blogs: 3
  }

  test('when list has only one object', () => {
    const result = listHelper.mostBlogsAuthor([blogs[0]])
    assert.deepStrictEqual(result, {author: blogs[0].author, blogs: 1})
  })

  test('of author with the most blog posts', () => {
    const result = listHelper.mostBlogsAuthor(blogs)
    assert.deepStrictEqual(result, mostBlogsAuthor)
  })

  test('of empty array for the most blog posts', () => {
    const result = listHelper.mostBlogsAuthor([])
    assert.deepStrictEqual(result, null)
  })
})