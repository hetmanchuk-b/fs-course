const {describe, test, after, beforeEach} = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const supertest = require('supertest')
const Blog = require('../models/blogs')
const User = require('../models/users')
const app = require('../app')
const {usersInDb, nonExistingUserId, initialUsers} = require('./test_helper')

const api = supertest(app)

describe('users api', () => {
  beforeEach(async () => {
    await User.deleteMany({})
    await User.insertMany(initialUsers)
  })

  test('all users are returned', async () => {
    const response = await api.get('/api/users')
    assert.strictEqual(response.body.length, initialUsers.length)
  })

  describe('user creation', () => {
    test('succeeds with a fresh username', async () => {
      const usersAtStart = await usersInDb()

      const newUser = {
        username: 'mluukkai',
        name: 'Matti Luukkainen',
        password: 'salainen',
      }

      await api
        .post('/api/users')
        .send(newUser)
        .expect(201)
        .expect('Content-Type', /application\/json/)

      const usersAtEnd = await usersInDb()
      assert.strictEqual(usersAtEnd.length, usersAtStart.length + 1)
      const usernames = usersAtEnd.map((u) => u.username)
      assert(usernames.includes(newUser.username))
    })

    test('with short username and password returns status code 400', async () => {
      const newUser = {
        username: 'm',
        name: 'name name name',
        password: '12',
      }
      await api
        .post('/api/users')
        .send(newUser)
        .expect(400)
    })
  })

})

after(async () => {
  await mongoose.connection.close()
})