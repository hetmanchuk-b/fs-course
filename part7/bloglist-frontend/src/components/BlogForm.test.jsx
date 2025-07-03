import {render, screen} from '@testing-library/react';
import {test, expect, describe, vi} from "vitest";
import {userEvent} from "@testing-library/user-event";

import BlogForm from "./BlogForm";

describe('<BlogForm />', () => {
  test('form calls event handler with the right details when a new blog is created ', async () => {
    const user = userEvent.setup();
    const createBlog = vi.fn()
    const {container} = render(<BlogForm onSaveBlog={createBlog} />)
    const titleInput = container.querySelector('#blog-form-title')
    const authorInput = container.querySelector('#blog-form-author')
    const urlInput = container.querySelector('#blog-form-url')
    const saveButton = screen.getByText('Save')
    await user.type(titleInput, 'title')
    await user.type(authorInput, 'author')
    await user.type(urlInput, 'url')
    await user.click(saveButton)
    expect(createBlog.mock.calls).toHaveLength(1)
    expect(createBlog.mock.calls[0][0].title).toBe('title')
    expect(createBlog.mock.calls[0][0].author).toBe('author')
    expect(createBlog.mock.calls[0][0].url).toBe('url')
  })

})