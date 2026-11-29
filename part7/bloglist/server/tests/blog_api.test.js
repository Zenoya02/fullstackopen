const { test, describe, after, beforeEach } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const bcrypt = require('bcrypt')
const app = require('../app')
const helper = require('./test_helper')
const Blog = require('../models/blog')
const User = require('../models/user')

const api = supertest(app)

let token = null

beforeEach(async () => {
  await Blog.deleteMany({})
  await User.deleteMany({})

  const passwordHash = await bcrypt.hash('sekret', 10)
  const user = new User({ username: 'root', name: 'Superuser', passwordHash })
  await user.save()

  // every initial blog belongs to root
  const blogs = helper.initialBlogs.map(blog => ({ ...blog, user: user._id }))
  const savedBlogs = await Blog.insertMany(blogs)
  user.blogs = savedBlogs.map(blog => blog._id)
  await user.save()

  const response = await api.post('/api/login').send({ username: 'root', password: 'sekret' })
  token = response.body.token
})

describe('when there are some blogs saved', () => {
  test('blogs are returned as json', async () => {
    await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-Type', /application\/json/)
  })

  test('all blogs are returned', async () => {
    const response = await api.get('/api/blogs')

    assert.strictEqual(response.body.length, helper.initialBlogs.length)
  })

  test('the unique identifier of blogs is named id', async () => {
    const response = await api.get('/api/blogs')

    response.body.forEach(blog => {
      assert.ok(blog.id)
      assert.strictEqual(blog._id, undefined)
    })
  })

  test('blogs contain the username and name of their creator', async () => {
    const response = await api.get('/api/blogs')

    assert.strictEqual(response.body[0].user.username, 'root')
    assert.strictEqual(response.body[0].user.name, 'Superuser')
  })
})

describe('adding a new blog', () => {
  test('succeeds with valid data and a token', async () => {
    const newBlog = {
      title: 'First class tests',
      author: 'Robert C. Martin',
      url: 'http://blog.cleancoder.com/uncle-bob/2017/05/05/TestDefinitions.htmll',
      likes: 10
    }

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length + 1)

    const titles = blogsAtEnd.map(blog => blog.title)
    assert(titles.includes('First class tests'))
  })

  test('sets the logged in user as the creator', async () => {
    const newBlog = {
      title: 'Type wars',
      author: 'Robert C. Martin',
      url: 'http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html'
    }

    const response = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog)
      .expect(201)

    const users = await helper.usersInDb()
    const root = users.find(user => user.username === 'root')
    assert.strictEqual(response.body.user, root.id)
    assert(root.blogs.map(id => id.toString()).includes(response.body.id))
  })

  test('without likes defaults likes to 0', async () => {
    const newBlog = {
      title: 'TDD harms architecture',
      author: 'Robert C. Martin',
      url: 'http://blog.cleancoder.com/uncle-bob/2017/03/03/TDD-Harms-Architecture.html'
    }

    const response = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog)
      .expect(201)

    assert.strictEqual(response.body.likes, 0)
  })

  test('without title fails with status 400', async () => {
    const newBlog = {
      author: 'Robert C. Martin',
      url: 'http://blog.cleancoder.com/'
    }

    await api.post('/api/blogs').set('Authorization', `Bearer ${token}`).send(newBlog).expect(400)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
  })

  test('without url fails with status 400', async () => {
    const newBlog = {
      title: 'No url here',
      author: 'Robert C. Martin'
    }

    await api.post('/api/blogs').set('Authorization', `Bearer ${token}`).send(newBlog).expect(400)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
  })

  test('without a token fails with status 401', async () => {
    const newBlog = {
      title: 'Not allowed',
      author: 'Someone',
      url: 'http://example.com'
    }

    const response = await api.post('/api/blogs').send(newBlog).expect(401)

    assert(response.body.error.includes('token missing'))

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
  })

  test('with an invalid token fails with status 401', async () => {
    const newBlog = {
      title: 'Not allowed',
      author: 'Someone',
      url: 'http://example.com'
    }

    const response = await api
      .post('/api/blogs')
      .set('Authorization', 'Bearer notarealtoken')
      .send(newBlog)
      .expect(401)

    assert(response.body.error.includes('token invalid'))
  })
})

describe('deleting a blog', () => {
  test('succeeds with status 204 when done by the creator', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const blogToDelete = blogsAtStart[0]

    await api
      .delete(`/api/blogs/${blogToDelete.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length - 1)

    const titles = blogsAtEnd.map(blog => blog.title)
    assert(!titles.includes(blogToDelete.title))
  })

  test('fails with status 401 without a token', async () => {
    const blogsAtStart = await helper.blogsInDb()

    await api.delete(`/api/blogs/${blogsAtStart[0].id}`).expect(401)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
  })

  test('fails with status 403 when done by another user', async () => {
    await api
      .post('/api/users')
      .send({ username: 'other', name: 'Other User', password: 'password' })
    const login = await api.post('/api/login').send({ username: 'other', password: 'password' })

    const blogsAtStart = await helper.blogsInDb()

    await api
      .delete(`/api/blogs/${blogsAtStart[0].id}`)
      .set('Authorization', `Bearer ${login.body.token}`)
      .expect(403)

    const blogsAtEnd = await helper.blogsInDb()
    assert.strictEqual(blogsAtEnd.length, helper.initialBlogs.length)
  })

  test('fails with status 404 if the blog does not exist', async () => {
    const id = await helper.nonExistingId()

    await api.delete(`/api/blogs/${id}`).set('Authorization', `Bearer ${token}`).expect(404)
  })
})

describe('updating a blog', () => {
  test('succeeds in changing the likes', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const blogToUpdate = blogsAtStart[0]

    const response = await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .send({ ...blogToUpdate, likes: blogToUpdate.likes + 1 })
      .expect(200)
      .expect('Content-Type', /application\/json/)

    assert.strictEqual(response.body.likes, blogToUpdate.likes + 1)

    const blogsAtEnd = await helper.blogsInDb()
    const updated = blogsAtEnd.find(blog => blog.id === blogToUpdate.id)
    assert.strictEqual(updated.likes, blogToUpdate.likes + 1)
  })

  test('fails with status 404 if the blog does not exist', async () => {
    const id = await helper.nonExistingId()

    await api
      .put(`/api/blogs/${id}`)
      .send({ title: 'x', url: 'http://example.com', likes: 1 })
      .expect(404)
  })

  test('fails with status 400 if the id is malformatted', async () => {
    await api
      .put('/api/blogs/12345')
      .send({ title: 'x', url: 'http://example.com', likes: 1 })
      .expect(400)
  })
})

describe('commenting a blog', () => {
  test('adds the comment to the blog without a token', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const blog = blogsAtStart[0]

    const response = await api
      .post(`/api/blogs/${blog.id}/comments`)
      .send({ comment: 'a really useful post' })
      .expect(201)
      .expect('Content-Type', /application\/json/)

    assert.deepStrictEqual(response.body.comments, ['a really useful post'])

    const blogsAtEnd = await helper.blogsInDb()
    const commented = blogsAtEnd.find(b => b.id === blog.id)
    assert.deepStrictEqual(commented.comments, ['a really useful post'])
  })

  test('fails with status 400 if the comment is missing', async () => {
    const blogsAtStart = await helper.blogsInDb()

    await api.post(`/api/blogs/${blogsAtStart[0].id}/comments`).send({}).expect(400)
  })

  test('fails with status 404 if the blog does not exist', async () => {
    const id = await helper.nonExistingId()

    await api.post(`/api/blogs/${id}/comments`).send({ comment: 'hello' }).expect(404)
  })
})

after(async () => {
  await mongoose.connection.close()
})
