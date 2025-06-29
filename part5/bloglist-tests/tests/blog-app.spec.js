const { test, expect, beforeEach, describe } = require('@playwright/test')
const {loginWith, createBlog, expandBlogByTitle} = require("./helpers");

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await request.post('/api/users', {
      data: {
        name: "[RSRL]ROOTER",
        username: 'root',
        password: 'root'
      }
    })
    await request.post('/api/users', {
      data: {
        name: "[RSRL]SVESTA",
        username: 'root1',
        password: 'root1'
      }
    })

    await page.goto('/')
  })

  test('Login form is shown', async ({ page }) => {
    const locator = await page.getByText('Log in to application')
    await expect(locator).toBeVisible();
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'root', 'root')
      await expect(page.getByText('[RSRL]ROOTER logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'root', 'wrong')
      const errorDiv = page.locator('.error')
      await expect(errorDiv).toContainText('Wrong credentials')
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'root', 'root')
    })

    test('can log out', async ({ page }) => {
      const logoutButton = await page.getByRole('button', {name: 'Logout'})
      await expect(logoutButton).toBeVisible()
      await logoutButton.click()
      await expect(page.getByText('Log in to application')).toBeVisible();
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, {
        title: 'New Test Blog',
        author: 'New Test author',
        url: 'https://www.google.com',
      })

      const successDiv = await page.locator('.success')
      await expect(successDiv).toContainText('a new blog New Test Blog by New Test author added!')
    })

    describe('When blog created', () => {
      beforeEach(async ({ page }) => {
        await createBlog(page, {
          title: 'New Test Blog',
          author: 'New Test author',
          url: 'https://www.google.com',
        })
        await createBlog(page, {
          title: 'Old Blog',
          author: 'Old author',
          url: 'https://www.duckduckgo.com',
        })
      })

      test('can be liked', async ({ page }) => {
        const newBlogElement = await expandBlogByTitle(page, 'New Test Blog')
        await newBlogElement.locator('.blog-like').click()
        await expect(newBlogElement.getByText('likes: 1')).toBeVisible()
        await newBlogElement.getByRole('button', {name: 'Collapse'}).click()
      })

      test('creator can delete the blog', async ({ page }) => {
        const blogElement = await page.getByText('Old Blog')
        await blogElement.getByRole('button', {name: 'Expand'}).click()
        const blogContent = await page
          .getByRole('link', {name: 'https://www.duckduckgo.com'})
          .locator('..')
        page.once('dialog', (dialog) => dialog.accept());
        const removeLocator = await blogContent.getByRole('button', {name: 'Remove'})
        await removeLocator.click()
        await expect(page.locator('.success')).toContainText('Blog Old Blog has been removed');
      })

      test('only creator can see blog\'s delete button', async ({ page }) => {
        await page.getByRole('button', {name: 'Logout'}).click()
        await loginWith(page, 'root1', 'root1')
        const blogElement = await page.getByText('New Test Blog')
        await blogElement.getByRole('button', {name: 'Expand'}).click()
        await expect(page.getByText('https://www.google.com')).toBeVisible()
        await expect(blogElement.getByRole('button', {name: 'Remove'})).not.toBeVisible()
      })
    })

    describe('Blogs order', () => {
      test('blogs are arranged in the order according to the likes, most likes first', async ({ page }) => {
        await createBlog(page, {
          title: 'Most Liked Blog',
          author: 'Author A',
          url: 'https://www.google.com'
        });
        await createBlog(page, {
          title: 'Second Liked Blog',
          author: 'Author B',
          url: 'https://www.duckduckgo.com'
        });
        await createBlog(page, {
          title: 'Least Liked Blog',
          author: 'Author C',
          url: 'https://www.example.com'
        });

        const mostLikedElem = await expandBlogByTitle(page, 'Most Liked Blog')
        const secondLikedElem = await expandBlogByTitle(page, 'Second Liked Blog')
        const leastLikedElem = await expandBlogByTitle(page, 'Least Liked Blog')

        const firstBlogLikeButton = await mostLikedElem.locator('.blog-like')
        const secondBlogLikeButton = await secondLikedElem.locator('.blog-like')

        for (let i = 1; i < 5; i++) {
          await firstBlogLikeButton.click()
          await mostLikedElem.getByText(`Likes: ${i}`).waitFor()
        }
        for (let i = 1; i < 3; i++) {
          await secondBlogLikeButton.click()
          await secondLikedElem.getByText(`Likes: ${i}`).waitFor()
        }

        const blogItems = await page.locator('.blog-item').all()
        const blogTitles = await Promise.all(
          blogItems.map(async (blog) => {
            const content = await blog.locator('.blog-header').textContent()
            return content.replace(/Collapse|Expand/, '')
          })
        )

        await expect(blogTitles[0]).toContain('Most Liked Blog')
        await expect(blogTitles[1]).toContain('Second Liked Blog')
        await expect(blogTitles[2]).toContain('Least Liked Blog')
      })
    })
  })
})