import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<any>(null)
  const token = ref<string | null>(localStorage.getItem('token'))

  const isLoggedIn = computed(() => !!token.value)

  function setUser(userData: any) {
    user.value = userData
  }

  function setToken(newToken: string) {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  function login(email: string, _password: string) {
    const mockToken = 'mock-jwt-token-' + Date.now()
    setToken(mockToken)
    setUser({ email, name: 'Usuário Demo' })
  }

  function signup(email: string, _password: string, name: string) {
    const mockToken = 'mock-jwt-token-' + Date.now()
    setToken(mockToken)
    setUser({ email, name })
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
  }

  return {
    user,
    token,
    isLoggedIn,
    setUser,
    setToken,
    login,
    signup,
    logout
  }
})
