const {test, describe} = require('node:test')
const assert = require('node:assert')
const listHelper = require('../utils/list-helper')
const blogs = require('../data/mock-blogs.json')

describe('most liked author', () => {
  const likedAuthor = {
    author: "Edsger W. Dijkstra",
    likes: 17
  }

  test('when list has only one object', () => {
    const result = listHelper.mostLikedAuthor([blogs[0]])
    assert.deepStrictEqual(result, {author: blogs[0].author, likes: blogs[0].likes})
  })

  test('of author with the most likes', () => {
    const result = listHelper.mostLikedAuthor(blogs)
    assert.deepStrictEqual(result, likedAuthor)
  })

  test('of empty array for the most liked author', () => {
    const result = listHelper.mostLikedAuthor([])
    assert.deepStrictEqual(result, null)
  })
})