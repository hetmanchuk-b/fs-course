import {render, screen} from "@testing-library/react";
import {test, expect, describe, vi} from "vitest";
import {userEvent} from "@testing-library/user-event";

import Blog from './Blog'

describe("<Blog />", () => {
  const mockBlog = {
    id: 'mockId',
    title: 'Lorem Ipsum',
    author: "Author",
    url: "https://google.com/",
    likes: 123
  }

  test('does not render its content by default', () => {
    const mockHandler = vi.fn()
    const {container} = render(<Blog blog={mockBlog} onRemove={mockHandler} />)
    const content = container.querySelector('.blog-content')
    expect(content).toBeNull()
  })

  test('blog`s content is shown when the button has been clicked', async () => {
    const mockHandler = vi.fn()
    const {container} = render(<Blog blog={mockBlog} onRemove={mockHandler} onLike={mockHandler} />)
    const user = userEvent.setup()
    const button = container.querySelector('.blog-toggle')
    await user.click(button)
    const content = container.querySelector('.blog-content')
    expect(content).toBeDefined()
    const closeButton = screen.getByText('Collapse')
    expect(closeButton).toBeDefined()
  })

  test('if like button clicked twice, the event handler is called twice', async () => {
    const mockHandler = vi.fn()
    const likeMockHandler = vi.fn()
    const user = userEvent.setup()
    const {container} = render(<Blog blog={mockBlog} onRemove={mockHandler} onLike={likeMockHandler} />)
    const buttonToggle = container.querySelector('.blog-toggle')
    await user.click(buttonToggle)
    const buttonLike = container.querySelector('.blog-like')
    await user.click(buttonLike)
    await user.click(buttonLike)
    expect(likeMockHandler.mock.calls).toHaveLength(2)
  })
})