import { ref } from 'vue'

export const isAuthenticated = ref(false)

const USER = 'hetvi'
const PASS = 'hetvi123'

export function login(u, p) {
  if (u === USER && p === PASS) {
    isAuthenticated.value = true
    return true
  }
  return false
}

export function logout() {
  isAuthenticated.value = false
}