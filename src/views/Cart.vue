<template>
  <div class="cart-page">
    <h1>Carrinho de Compras</h1>

    <div v-if="cartStore.cart.length === 0" class="empty-cart">
      <p>Seu carrinho está vazio</p>
      <router-link to="/" class="btn-continue">Continuar Comprando</router-link>
    </div>

    <div v-else class="cart-content">
      <div class="cart-items">
        <div v-for="item in cartStore.cart" :key="item.id" class="cart-item">
          <img :src="item.image" :alt="item.name" />

          <div class="item-info">
            <h3>{{ item.name }}</h3>
            <div class="item-variants">
              <span v-if="item.selectedColor">Cor: {{ item.selectedColor }}</span>
              <span v-if="item.selectedSize">Tamanho: {{ item.selectedSize }}</span>
            </div>
          </div>

          <div class="item-price">
            <span>R$ {{ item.price.toFixed(2) }}</span>
          </div>

          <div class="item-quantity">
            <button @click="decreaseQuantity(item)">-</button>
            <input
              type="number"
              :value="item.quantity"
              @change="updateQuantity(item, $event)"
              min="1"
            />
            <button @click="increaseQuantity(item)">+</button>
          </div>

          <div class="item-total">
            <span>R$ {{ (item.price * item.quantity).toFixed(2) }}</span>
          </div>

          <button @click="cartStore.removeFromCart(item.id)" class="btn-remove">
            🗑️
          </button>
        </div>
      </div>

      <div class="cart-summary">
        <h2>Resumo do Pedido</h2>

        <div class="summary-row">
          <span>Subtotal</span>
          <span>R$ {{ cartStore.cartTotal.toFixed(2) }}</span>
        </div>

        <div class="summary-row">
          <span>Frete</span>
          <span>{{ shipping === 0 ? 'Grátis' : 'R$ ' + shipping.toFixed(2) }}</span>
        </div>

        <div class="summary-total">
          <span>Total</span>
          <span>R$ {{ (cartStore.cartTotal + shipping).toFixed(2) }}</span>
        </div>

        <router-link to="/checkout" class="btn-checkout">
          Finalizar Compra
        </router-link>

        <router-link to="/" class="btn-continue-shopping">
          Continuar Comprando
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '../stores/cart'
import type { CartItem } from '../stores/cart'

const cartStore = useCartStore()

const shipping = computed(() => {
  return cartStore.cartTotal >= 199 ? 0 : 15
})

function updateQuantity(item: CartItem, event: Event) {
  const target = event.target as HTMLInputElement
  const newQuantity = parseInt(target.value)
  if (newQuantity > 0) {
    cartStore.updateQuantity(item.id, newQuantity)
  }
}

function increaseQuantity(item: CartItem) {
  cartStore.updateQuantity(item.id, item.quantity + 1)
}

function decreaseQuantity(item: CartItem) {
  if (item.quantity > 1) {
    cartStore.updateQuantity(item.id, item.quantity - 1)
  }
}
</script>

<style scoped>
.cart-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.cart-page h1 {
  margin-bottom: 24px;
  color: #333;
}

.empty-cart {
  text-align: center;
  padding: 60px 20px;
}

.empty-cart p {
  color: #999;
  font-size: 1.2rem;
  margin-bottom: 20px;
}

.btn-continue {
  display: inline-block;
  padding: 12px 24px;
  background: #ee4d2d;
  color: white;
  text-decoration: none;
  border-radius: 4px;
}

.cart-content {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 24px;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cart-item {
  display: grid;
  grid-template-columns: 100px 1fr auto auto auto auto;
  gap: 16px;
  align-items: center;
  padding: 16px;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}

.cart-item img {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 4px;
}

.item-info h3 {
  font-size: 1rem;
  margin-bottom: 8px;
  color: #333;
}

.item-variants {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.85rem;
  color: #666;
}

.item-price span,
.item-total span {
  font-weight: bold;
  color: #ee4d2d;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 8px;
}

.item-quantity button {
  width: 30px;
  height: 30px;
  border: 1px solid #e0e0e0;
  background: white;
  border-radius: 4px;
  cursor: pointer;
}

.item-quantity input {
  width: 50px;
  padding: 6px;
  text-align: center;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
}

.btn-remove {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  padding: 8px;
}

.cart-summary {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  height: fit-content;
  position: sticky;
  top: 180px;
}

.cart-summary h2 {
  font-size: 1.2rem;
  margin-bottom: 20px;
  color: #333;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  color: #666;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  padding-top: 16px;
  border-top: 1px solid #e0e0e0;
  margin-top: 16px;
  font-size: 1.2rem;
  font-weight: bold;
  color: #333;
}

.btn-checkout {
  display: block;
  width: 100%;
  padding: 14px;
  background: #ee4d2d;
  color: white;
  text-align: center;
  text-decoration: none;
  border-radius: 4px;
  margin-top: 20px;
  transition: background 0.3s;
}

.btn-checkout:hover {
  background: #d73211;
}

.btn-continue-shopping {
  display: block;
  width: 100%;
  padding: 14px;
  background: white;
  color: #ee4d2d;
  text-align: center;
  text-decoration: none;
  border: 1px solid #ee4d2d;
  border-radius: 4px;
  margin-top: 12px;
}

@media (max-width: 768px) {
  .cart-content {
    grid-template-columns: 1fr;
  }

  .cart-item {
    grid-template-columns: 80px 1fr;
    gap: 12px;
  }

  .item-price,
  .item-quantity,
  .item-total {
    grid-column: 2;
  }

  .btn-remove {
    grid-column: 2;
    justify-self: end;
  }
}
</style>
