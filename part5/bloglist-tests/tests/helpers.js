const loginWith = async (page, username, password) => {
  await page.getByTestId('username').fill(username)
  await page.getByTestId('password').fill(password)
  await page.getByRole('button', {name: 'Login'}).click()
  // await page.waitForSelector('.success')
}

const createBlog = async (page, {title, author, url}) => {
  await page.getByRole('button', { name: 'Create new blog' }).click()
  await page.locator('#blog-form-title').fill(title)
  await page.locator('#blog-form-author').fill(author)
  await page.locator('#blog-form-url').fill(url)
  await page.getByRole('button', {name: 'Save'}).click()
  await page.getByText(title).nth(1).waitFor()
}

const expandBlogByTitle = async (page, title) => {
  const blogElement = await page.getByText(title).locator('..')
  await blogElement.getByRole('button', {name: 'Expand'}).click()
  // await page.waitForSelector('.blog-content', {state: 'visible'})
  return blogElement
}

export { loginWith, createBlog, expandBlogByTitle }