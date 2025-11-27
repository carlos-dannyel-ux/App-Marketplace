<template>
  <div class="auth-page">
    <div class="auth-card">
      <h1>Login</h1>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>Email</label>
          <input type="email" v-model="email" required />
        </div>

        <div class="form-group">
          <label>Senha</label>
          <input type="password" v-model="password" required />
        </div>

        <button type="submit" class="btn-submit">Entrar</button>
      </form>

      <p class="auth-link">
        Não tem conta?
        <router-link to="/signup">Cadastre-se</router-link>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')

function handleLogin() {
  authStore.login(email.value, password.value)
  router.push('/')
}
</script>

<style scoped>
.auth-page {
  max-width: 400px;
  margin: 60px auto;
  padding: 20px;
}

.auth-card {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 32px;
}

.auth-card h1 {
  text-align: center;
  margin-bottom: 24px;
  color: #333;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  color: #333;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 0.95rem;
}

.btn-submit {
  width: 100%;
  padding: 12px;
  background: #ee4d2d;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  margin-top: 8px;
}

.btn-submit:hover {
  background: #d73211;
}

.auth-link {
  text-align: center;
  margin-top: 16px;
  color: #666;
}

.auth-link a {
  color: #ee4d2d;
  text-decoration: none;
}
</style>
