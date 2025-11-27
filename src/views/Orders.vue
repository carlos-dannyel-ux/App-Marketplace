<template>
  <div class="orders-page">
    <h1>Meus Pedidos</h1>

    <div v-if="orders.length === 0" class="empty-orders">
      <p>Você ainda não fez nenhum pedido</p>
      <router-link to="/" class="btn-shop">Começar a Comprar</router-link>
    </div>

    <div v-else class="orders-list">
      <div v-for="order in orders" :key="order.id" class="order-card">
        <div class="order-header">
          <h3>Pedido #{{ order.id }}</h3>
          <span :class="['status', order.status]">{{ getStatusText(order.status) }}</span>
        </div>

        <div class="order-items">
          <div v-for="item in order.items" :key="item.id" class="order-item">
            <img :src="item.image" :alt="item.name" />
            <div class="item-info">
              <span class="item-name">{{ item.name }}</span>
              <span class="item-qty">Qtd: {{ item.quantity }}</span>
            </div>
            <span class="item-price">R$ {{ (item.price * item.quantity).toFixed(2) }}</span>
          </div>
        </div>

        <div class="order-footer">
          <span class="order-date">{{ formatDate(order.date) }}</span>
          <span class="order-total">Total: R$ {{ order.total.toFixed(2) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface OrderItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

interface Order {
  id: number
  date: string
  status: string
  total: number
  items: OrderItem[]
}

const orders = ref<Order[]>([
  {
    id: 1001,
    date: '2025-01-20',
    status: 'delivered',
    total: 389.80,
    items: [
      {
        id: 1,
        name: 'Tênis Esportivo Premium',
        price: 189.90,
        quantity: 2,
        image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400'
      }
    ]
  }
])

function getStatusText(status: string) {
  const statusMap: Record<string, string> = {
    pending: 'Pendente',
    processing: 'Em Processamento',
    shipped: 'Enviado',
    delivered: 'Entregue',
    cancelled: 'Cancelado'
  }
  return statusMap[status] || status
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('pt-BR')
}
</script>

<style scoped>
.orders-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

.orders-page h1 {
  margin-bottom: 24px;
  color: #333;
}

.empty-orders {
  text-align: center;
  padding: 60px 20px;
}

.empty-orders p {
  color: #999;
  font-size: 1.2rem;
  margin-bottom: 20px;
}

.btn-shop {
  display: inline-block;
  padding: 12px 24px;
  background: #ee4d2d;
  color: white;
  text-decoration: none;
  border-radius: 4px;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.order-card {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e0e0e0;
}

.order-header h3 {
  color: #333;
  font-size: 1.1rem;
}

.status {
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: 500;
}

.status.delivered {
  background: #e8f5e9;
  color: #2e7d32;
}

.status.shipped {
  background: #e3f2fd;
  color: #1565c0;
}

.status.processing {
  background: #fff3e0;
  color: #e65100;
}

.status.pending {
  background: #fce4ec;
  color: #c2185b;
}

.order-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 16px;
}

.order-item {
  display: grid;
  grid-template-columns: 60px 1fr auto;
  gap: 12px;
  align-items: center;
}

.order-item img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 4px;
}

.item-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.item-name {
  color: #333;
  font-size: 0.95rem;
}

.item-qty {
  color: #666;
  font-size: 0.85rem;
}

.item-price {
  font-weight: bold;
  color: #ee4d2d;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid #e0e0e0;
}

.order-date {
  color: #666;
  font-size: 0.9rem;
}

.order-total {
  font-weight: bold;
  font-size: 1.1rem;
  color: #333;
}
</style>
