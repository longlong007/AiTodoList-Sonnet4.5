import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || '')
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))

  const isAuthenticated = computed(() => !!token.value)

  async function sendCode(phone: string) {
    const response = await api.post('/auth/send-code', { phone })
    return response.data
  }

  async function login(phone: string, code: string) {
    const response = await api.post('/auth/login', { phone, code })
    const { access_token, user: userData } = response.data
    
    token.value = access_token
    user.value = userData
    
    localStorage.setItem('token', access_token)
    localStorage.setItem('user', JSON.stringify(userData))
    
    return userData
  }

  function logout() {
    token.value = ''
    user.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  return {
    token,
    user,
    isAuthenticated,
    sendCode,
    login,
    logout
  }
})
