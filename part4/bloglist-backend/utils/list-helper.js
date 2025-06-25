const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.length === 0 ? 0 : blogs.reduce((acc, current) => acc + current.likes, 0)
}

const favouriteBlog = (blogs) => {
  const sortedByLikes = blogs.sort((a, b) => b.likes - a.likes)
  return blogs.length === 0
    ? {}
    : sortedByLikes[0]
}

const mostBlogsAuthor = (blogs) => {
  const authorsList = blogs.map((blog) => blog.author)
  const authorsWithBlog = []
  authorsList.forEach((author) => {
    const existingAuthor = authorsWithBlog.findIndex((authorWithBlog) => author === authorWithBlog.author)
    if (existingAuthor === -1) {
      authorsWithBlog.push({author, blogs: 1})
    } else {
      authorsWithBlog[existingAuthor].blogs++
    }
  })

  return blogs.length === 0
    ? null
    : authorsWithBlog.sort((a, b) => b.blogs - a.blogs)[0]
}

const mostLikedAuthor = (blogs) => {
  const authorsWithLikesList = blogs.map((blog) => ({author: blog.author, likes: blog.likes}))
  const authorsWithLikes = []
  authorsWithLikesList.forEach((blog) => {
    const existingAuthor = authorsWithLikes.findIndex((authorWithBlog) => authorWithBlog.author === blog.author)
    if (existingAuthor === -1) {
      authorsWithLikes.push({author: blog.author, likes: blog.likes})
    } else {
      authorsWithLikes[existingAuthor].likes += blog.likes
    }
  })

  return blogs.length === 0
    ? null
    : authorsWithLikes.sort((a, b) => b.likes - a.likes)[0]
}

module.exports = {dummy, totalLikes, favouriteBlog, mostBlogsAuthor, mostLikedAuthor}