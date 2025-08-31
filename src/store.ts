import { reactive } from 'vue'
import type { User } from './types'

interface State {
  user: User | null
}

const state = reactive<State>({
  user: null,
})

const storedUser = localStorage.getItem('user')
if (storedUser) {
  state.user = JSON.parse(storedUser)
}

function Login(user: User) {
  state.user = user
  localStorage.setItem('user', JSON.stringify(user))
}

function Register(user: User) {
  localStorage.setItem('user', JSON.stringify(user))
  state.user = user
}

function loginOut() {
  state.user = null
  localStorage.removeItem('user')
}

export const store = {
  state,
  Login,
  Register,
  loginOut,
}
