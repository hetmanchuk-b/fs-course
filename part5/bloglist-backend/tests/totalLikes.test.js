const {test, describe} = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list-helper')
const blogs = require('../data/mock-blogs.json')

describe('total likes', () => {
  test('when list has only one blog, equals the likes of that', () => {
    const listWithOneBlog = [blogs[0]]
    const result = listHelper.totalLikes(listWithOneBlog)
    assert.strictEqual(result, 7)
  })

  test('of 6 mock blog posts', () => {
    const result = listHelper.totalLikes(blogs)
    assert.strictEqual(result, 36)
  })

  test('of empty array', () => {
    const result = listHelper.totalLikes([])
    assert.strictEqual(result, 0)
  })
})