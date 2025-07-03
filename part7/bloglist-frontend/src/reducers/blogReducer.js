import {createSlice} from "@reduxjs/toolkit";
import blogService from "../services/blogs";
import {sortByLikes} from "../utils/index.js";

const blogSlice = createSlice({
  name: "blogs",
  initialState: [],
  reducers: {
    appendBlog(state, action) {
      state.push(action.payload)
    },
    setAll(state, action) {
      return action.payload.sort(sortByLikes)
    },
    remove(state, action) {
      return state.filter((blog) => blog.id !== action.payload)
    },
    like(state, action) {
      const blogId = action.payload
      return state
        .map((blog) => blog.id === blogId ? ({...blog, likes: blog.likes + 1}) : blog)
        .toSorted(sortByLikes)
    },
    comment(state, action) {
      const blogId = action.payload.id
      const comment = action.payload.comment
      return state
        .map((blog) => {
          return blog.id === blogId
            ? ({...blog, comments: [...blog.comments, {body: comment, _id: `comment-${blog.comments.length + 1}`}]})
            : blog
        })
    }
  }
})

export const initializeBlogs = () => {
  return async (dispatch) => {
    const blogs = await blogService.getAll();
    dispatch(blogSlice.actions.setAll(blogs))
  }
}

export const createBlog = (blog) => {
  return async (dispatch) => {
    const newBlog = await blogService.create(blog);
    dispatch(blogSlice.actions.appendBlog(newBlog))
  }
}

export const removeBlog = (id) => {
  return async (dispatch) => {
    await blogService.remove(id)
    dispatch(blogSlice.actions.remove(id))
  }
}

export const likeBlog = (id, likes) => {
  return async (dispatch) => {
    await blogService.update(id, {likes: likes + 1})
    dispatch(blogSlice.actions.like(id))
  }
}

export const commentBlog = (id, comment) => {
  return async (dispatch) => {
    await blogService.saveComment(id, comment)
    dispatch(blogSlice.actions.comment({id, comment}))
  }
}

export default blogSlice.reducer