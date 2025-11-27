<template>
  <div class="navbar-wrapper">
    <div class="top-bar">
      <div class="container">
        <span>🚚 Frete grátis acima de R$ 199</span>
        <span>📦 Entrega rápida</span>
        <span>🔒 Compra segura</span>
      </div>
    </div>

    <nav class="navbar">
      <div class="container">
        <div class="navbar-left">
          <router-link to="/" class="logo">Tecno Shopee</router-link>

          <div class="search-bar">
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Buscar produtos..."
              @keyup.enter="onSearch"
            />
            <button @click="onSearch">🔍</button>
          </div>
        </div>

        <div class="navbar-right">
          <router-link to="/cart" class="cart-icon">
            🛒
            <span v-if="cartStore.cartCount" class="badge">{{ cartStore.cartCount }}</span>
          </router-link>

          <div v-if="authStore.isLoggedIn" class="user-menu">
            <router-link to="/profile">👤 Perfil</router-link>
            <button @click="authStore.logout">Sair</button>
          </div>
          <router-link v-else to="/login" class="login-btn">Login</router-link>
        </div>
      </div>
    </nav>

    <div class="categories-bar">
      <div class="container">
        <div
          v-for="cat in productsStore.categories"
          :key="cat"
          class="category-item"
          @click="filterByCategory(cat)"
        >
          {{ cat }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'
import { useProductsStore } from '../stores/products'

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()
const productsStore = useProductsStore()

const searchQuery = ref('')

function onSearch() {
  if (searchQuery.value.trim()) {
    router.push({ path: '/', query: { search: searchQuery.value } })
  }
}

function filterByCategory(category: string) {
  router.push({ path: '/', query: { category } })
}
</script>

<style scoped>
.navbar-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.top-bar {
  background: #333;
  color: white;
  font-size: 0.85rem;
  padding: 6px 0;
}

.top-bar .container {
  display: flex;
  justify-content: center;
  gap: 24px;
}

.navbar {
  background: #ee4d2d;
  padding: 12px 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar-left {
  display: flex;
  align-items: center;
  gap: 20px;
  flex: 1;
}

.logo {
  font-size: 1.8rem;
  font-weight: bold;
  color: white;
  text-decoration: none;
}

.search-bar {
  flex: 1;
  max-width: 600px;
  display: flex;
  background: white;
  border-radius: 4px;
  overflow: hidden;
}

.search-bar input {
  flex: 1;
  padding: 8px 12px;
  border: none;
  outline: none;
  font-size: 0.95rem;
}

.search-bar button {
  background: #ee4d2d;
  color: white;
  border: none;
  padding: 0 16px;
  cursor: pointer;
  font-size: 1.2rem;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.cart-icon {
  position: relative;
  font-size: 1.5rem;
  color: white;
  text-decoration: none;
}

.badge {
  position: absolute;
  top: -8px;
  right: -10px;
  background: #ffeb3b;
  color: #333;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 0.7rem;
  font-weight: bold;
}

.user-menu {
  display: flex;
  gap: 12px;
}

.user-menu a,
.user-menu button,
.login-btn {
  color: white;
  text-decoration: none;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.95rem;
}

.login-btn {
  background: rgba(255,255,255,0.2);
  padding: 6px 16px;
  border-radius: 4px;
}

.categories-bar {
  background: white;
  border-bottom: 1px solid #e0e0e0;
  padding: 12px 0;
}

.categories-bar .container {
  display: flex;
  gap: 24px;
  justify-content: center;
}

.category-item {
  cursor: pointer;
  color: #333;
  font-size: 0.95rem;
  transition: color 0.3s;
}

.category-item:hover {
  color: #ee4d2d;
}

@media (max-width: 768px) {
  .top-bar {
    display: none;
  }

  .navbar-left {
    flex-direction: column;
    gap: 10px;
  }

  .search-bar {
    max-width: 100%;
  }

  .categories-bar .container {
    overflow-x: auto;
    justify-content: flex-start;
  }
}
</style>
