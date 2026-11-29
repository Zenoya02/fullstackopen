const dummy = () => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.reduce((sum, blog) => sum + blog.likes, 0)
}

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  return blogs.reduce((favorite, blog) => (blog.likes > favorite.likes ? blog : favorite))
}

// returns the author with the highest count, e.g. { author: 'x', blogs: 3 }
const topAuthor = (counts, key) => {
  const authors = Object.keys(counts)
  if (authors.length === 0) {
    return null
  }

  const best = authors.reduce((a, b) => (counts[b] > counts[a] ? b : a))
  return { author: best, [key]: counts[best] }
}

const mostBlogs = (blogs) => {
  const counts = {}
  blogs.forEach(blog => {
    counts[blog.author] = (counts[blog.author] || 0) + 1
  })
  return topAuthor(counts, 'blogs')
}

const mostLikes = (blogs) => {
  const likes = {}
  blogs.forEach(blog => {
    likes[blog.author] = (likes[blog.author] || 0) + blog.likes
  })
  return topAuthor(likes, 'likes')
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}
