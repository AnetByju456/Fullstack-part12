import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { describe, expect, it, vi } from 'vitest'
import Todo from './Todo'

describe('Todo', () => {
  it('renders the todo text', () => {
    const todo = {
      _id: '1',
      text: 'Learn Docker',
      done: false
    }

    render(
      <Todo
        todo={todo}
        deleteTodo={vi.fn()}
        completeTodo={vi.fn()}
      />
    )

    expect(screen.getByText('Learn Docker')).toBeInTheDocument()
  })
})