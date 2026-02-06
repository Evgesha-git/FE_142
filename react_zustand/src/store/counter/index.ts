import { create } from 'zustand'

type State = {
  count: number
}

type Action = {
  type: 'increase' | 'decrease' | 'clearCounter',
  qty: number
}

type Actions = {
  dispatch: (action: Action) => void
}

const countReducer = (state: State, action: Action) => {
  switch (action.type) {
    case 'increase':
      return { count: state.count + action.qty }
    case 'decrease':
      return { count: state.count - action.qty }
    case 'clearCounter':
      return { count: 0 }
    default:
      return state
  }
}

export const useCounter = create<State & Actions>((set) => ({
  count: 0,
  dispatch: (action: Action) => set(state => countReducer(state, action))
}))