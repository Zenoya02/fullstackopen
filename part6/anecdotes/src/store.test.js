import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'

vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  }
}))

import anecdoteService from './services/anecdotes'
import useAnecdoteStore, { useAnecdotes, useAnecdoteActions } from './store'

const anecdotes = [
  { id: '1', content: 'Real artists ship code', votes: 2 },
  { id: '2', content: 'Simplicity is the ultimate sophistication', votes: 7 },
  { id: '3', content: 'Untested code is broken code', votes: 4 },
]

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes: [], filter: '' })
  vi.clearAllMocks()
})

describe('anecdote store', () => {
  it('state is initialized with the anecdotes returned by the backend', async () => {
    anecdoteService.getAll.mockResolvedValue(anecdotes)

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.initialize()
    })

    expect(anecdoteService.getAll).toHaveBeenCalledTimes(1)
    expect(useAnecdoteStore.getState().anecdotes).toEqual(anecdotes)
  })

  it('the anecdote list gets the anecdotes sorted by votes', () => {
    useAnecdoteStore.setState({ anecdotes })

    const { result } = renderHook(() => useAnecdotes())

    expect(result.current.map(a => a.votes)).toEqual([7, 4, 2])
    // sorting must not change the order of the array in the store
    expect(useAnecdoteStore.getState().anecdotes).toEqual(anecdotes)
  })

  it('the anecdote list gets only the anecdotes matching the filter', () => {
    useAnecdoteStore.setState({ anecdotes })

    const { result: list } = renderHook(() => useAnecdotes())
    const { result: actions } = renderHook(() => useAnecdoteActions())

    act(() => {
      actions.current.setFilter('CODE')
    })

    expect(list.current.map(a => a.content)).toEqual([
      'Untested code is broken code',
      'Real artists ship code',
    ])
  })

  it('voting increases the votes of the anecdote by one', async () => {
    useAnecdoteStore.setState({ anecdotes })
    anecdoteService.update.mockImplementation(async (id, anecdote) => anecdote)

    const { result: list } = renderHook(() => useAnecdotes())
    const { result: actions } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await actions.current.vote('1')
    })

    expect(anecdoteService.update).toHaveBeenCalledWith(
      '1', { id: '1', content: 'Real artists ship code', votes: 3 }
    )
    const voted = list.current.find(a => a.id === '1')
    expect(voted.votes).toBe(3)
  })
})
