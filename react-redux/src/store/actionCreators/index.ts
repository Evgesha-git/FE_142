import * as cash from './actionCash'
import * as users from './actionUser'

export const actions = {
  ...cash,
  ...users
}