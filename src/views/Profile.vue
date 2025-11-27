<template>
  <div class="profile-page">
    <h1>Meu Perfil</h1>

    <div class="profile-content">
      <section class="profile-info">
        <h2>Informações da Conta</h2>
        <div class="info-item">
          <strong>Nome:</strong>
          <span>{{ authStore.user?.name || 'Usuário' }}</span>
        </div>
        <div class="info-item">
          <strong>Email:</strong>
          <span>{{ authStore.user?.email || 'email@exemplo.com' }}</span>
        </div>
        <button @click="authStore.logout" class="btn-logout">Sair</button>
      </section>

      <section class="orders-section">
        <h2>Meus Pedidos</h2>
        <router-link to="/orders" class="btn-view-orders">
          Ver Todos os Pedidos
        </router-link>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
</script>

<style scoped>
.profile-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.profile-page h1 {
  margin-bottom: 24px;
  color: #333;
}

.profile-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.profile-info,
.orders-section {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 24px;
}

.profile-info h2,
.orders-section h2 {
  font-size: 1.2rem;
  margin-bottom: 20px;
  color: #333;
}

.info-item {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  color: #666;
}

.info-item strong {
  color: #333;
  min-width: 80px;
}

.btn-logout {
  padding: 10px 24px;
  background: #e0e0e0;
  color: #333;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 8px;
}

.btn-logout:hover {
  background: #d0d0d0;
}

.btn-view-orders {
  display: inline-block;
  padding: 10px 24px;
  background: #ee4d2d;
  color: white;
  text-decoration: none;
  border-radius: 4px;
}

.btn-view-orders:hover {
  background: #d73211;
}
</style>
