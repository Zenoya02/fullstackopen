const { test, expect, describe, beforeEach } = require('@playwright/test')
const { loginWith, createBlog } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await request.post('/api/users', {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen'
      }
    })

    await page.goto('/')
  })

  test('Login form is shown', async ({ page }) => {
    await expect(page.getByText('log in to application')).toBeVisible()
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')

      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'mluukkai', 'wrong')

      const errorDiv = page.locator('.error')
      await expect(errorDiv).toContainText('wrong username or password')
      await expect(errorDiv).toHaveCSS('color', 'rgb(255, 0, 0)')

      await expect(page.getByText('Matti Luukkainen logged in')).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'End to end testing', 'Playwright Tester', 'http://e2e.example.com')

      const blog = page.locator('.blog').filter({ hasText: 'End to end testing' })
      await expect(blog).toContainText('Playwright Tester')
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, 'Likeable blog', 'Playwright Tester', 'http://like.example.com')

      const blog = page.locator('.blog').filter({ hasText: 'Likeable blog' })
      await blog.getByRole('button', { name: 'view' }).click()
      await expect(blog).toContainText('likes 0')

      await blog.getByRole('button', { name: 'like' }).click()
      await expect(blog).toContainText('likes 1')
    })

    test('the user who added a blog can delete it', async ({ page }) => {
      await createBlog(page, 'Blog to delete', 'Playwright Tester', 'http://delete.example.com')

      const blog = page.locator('.blog').filter({ hasText: 'Blog to delete' })
      await blog.getByRole('button', { name: 'view' }).click()

      page.on('dialog', dialog => dialog.accept())
      await blog.getByRole('button', { name: 'remove' }).click()

      await expect(page.locator('.blog').filter({ hasText: 'Blog to delete' })).toHaveCount(0)
    })

    test('only the user who added a blog sees the remove button', async ({ page, request }) => {
      await createBlog(page, 'Not yours to delete', 'Playwright Tester', 'http://mine.example.com')

      await request.post('/api/users', {
        data: { name: 'Another User', username: 'another', password: 'salainen' }
      })

      await page.getByRole('button', { name: 'logout' }).click()
      await loginWith(page, 'another', 'salainen')
      await expect(page.getByText('Another User logged in')).toBeVisible()

      const blog = page.locator('.blog').filter({ hasText: 'Not yours to delete' })
      await blog.getByRole('button', { name: 'view' }).click()

      await expect(blog.getByRole('button', { name: 'like' })).toBeVisible()
      await expect(blog.getByRole('button', { name: 'remove' })).not.toBeVisible()
    })

    test('blogs are ordered by likes, most liked first', async ({ page }) => {
      await createBlog(page, 'First blog', 'Tester', 'http://first.example.com')
      await createBlog(page, 'Second blog', 'Tester', 'http://second.example.com')
      await createBlog(page, 'Third blog', 'Tester', 'http://third.example.com')

      // like a blog and wait for the new count before the next click
      const likeTimes = async (title, times) => {
        const blog = page.locator('.blog').filter({ hasText: title })
        await blog.getByRole('button', { name: 'view' }).click()
        for (let i = 1; i <= times; i++) {
          await blog.getByRole('button', { name: 'like' }).click()
          await expect(blog).toContainText(`likes ${i}`)
        }
      }

      await likeTimes('Third blog', 3)
      await likeTimes('Second blog', 1)
      await likeTimes('First blog', 2)

      const blogs = page.locator('.blog')
      await expect(blogs.nth(0)).toContainText('Third blog')
      await expect(blogs.nth(1)).toContainText('First blog')
      await expect(blogs.nth(2)).toContainText('Second blog')
    })
  })
})
