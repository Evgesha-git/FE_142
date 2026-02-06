import { create } from 'zustand'

export type Todo = {
  id: string,
  title: string,
  done: boolean
}

type State = {
  todos: Todo[]
}

type Action = {
  setTodo: (pld: Todo) => void
  checked: (pld: string) => void
  removeTodo: (pld: string) => void
  reset: () => void
}

export const useTodo = create<State & Action>((set, get, store) => ({
  todos: [],
  removeTodo(pld) {
    set(state => ({ todos: state.todos.filter(item => item.id !== pld) }))
  },
  setTodo(pld) {
    console.log(store)
    set(state => {
      if (state.todos.some(item => item.id === pld.id)) return state
      return { todos: [...state.todos, pld] }
    })
  },
  checked(pld) {
    console.log(get())
    set(state => ({
      todos: state.todos.map(item => {
        if (item.id === pld) {
          item.done = !item.done
          return item
        } else {
          return item
        }
      })
    }))
  },
  reset() {
    set(store.getInitialState())
  },
}))