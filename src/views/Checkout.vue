<template>
  <div class="checkout-page">
    <h1>Finalizar Compra</h1>

    <div class="checkout-content">
      <div class="checkout-form">
        <section class="form-section">
          <h2>Informações de Entrega</h2>
          <form @submit.prevent="handleCheckout">
            <div class="form-group">
              <label>Nome Completo</label>
              <input type="text" v-model="form.name" required />
            </div>

            <div class="form-group">
              <label>CEP</label>
              <input type="text" v-model="form.zip" required />
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Endereço</label>
                <input type="text" v-model="form.address" required />
              </div>

              <div class="form-group">
                <label>Número</label>
                <input type="text" v-model="form.number" required />
              </div>
            </div>

            <div class="form-group">
              <label>Complemento</label>
              <input type="text" v-model="form.complement" />
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Cidade</label>
                <input type="text" v-model="form.city" required />
              </div>

              <div class="form-group">
                <label>Estado</label>
                <input type="text" v-model="form.state" required />
              </div>
            </div>

            <div class="form-group">
              <label>Telefone</label>
              <input type="tel" v-model="form.phone" required />
            </div>
          </form>
        </section>

        <section class="form-section">
          <h2>Método de Pagamento</h2>
          <div class="payment-methods">
            <label class="payment-option">
              <input type="radio" v-model="form.paymentMethod" value="credit" />
              <span>💳 Cartão de Crédito</span>
            </label>

            <label class="payment-option">
              <input type="radio" v-model="form.paymentMethod" value="pix" />
              <span>💰 Pix</span>
            </label>

            <label class="payment-option">
              <input type="radio" v-model="form.paymentMethod" value="boleto" />
              <span>🏦 Boleto Bancário</span>
            </label>
          </div>
        </section>

        <button @click="handleCheckout" class="btn-place-order">
          Finalizar Pedido
        </button>
      </div>

      <div class="order-summary">
        <h2>Resumo do Pedido</h2>

        <div class="summary-items">
          <div v-for="item in cartStore.cart" :key="item.id" class="summary-item">
            <img :src="item.image" :alt="item.name" />
            <div class="item-details">
              <span class="item-name">{{ item.name }}</span>
              <span class="item-qty">Qtd: {{ item.quantity }}</span>
            </div>
            <span class="item-price">R$ {{ (item.price * item.quantity).toFixed(2) }}</span>
          </div>
        </div>

        <div class="summary-totals">
          <div class="total-row">
            <span>Subtotal</span>
            <span>R$ {{ cartStore.cartTotal.toFixed(2) }}</span>
          </div>

          <div class="total-row">
            <span>Frete</span>
            <span>{{ shipping === 0 ? 'Grátis' : 'R$ ' + shipping.toFixed(2) }}</span>
          </div>

          <div class="total-row final">
            <span>Total</span>
            <span>R$ {{ (cartStore.cartTotal + shipping).toFixed(2) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const form = ref({
  name: '',
  zip: '',
  address: '',
  number: '',
  complement: '',
  city: '',
  state: '',
  phone: '',
  paymentMethod: 'credit'
})

const shipping = computed(() => {
  return cartStore.cartTotal >= 199 ? 0 : 15
})

function handleCheckout() {
  if (!form.value.name || !form.value.zip || !form.value.address ||
      !form.value.number || !form.value.city || !form.value.state ||
      !form.value.phone || !form.value.paymentMethod) {
    alert('Por favor, preencha todos os campos obrigatórios')
    return
  }

  alert('Pedido realizado com sucesso!')
  cartStore.clearCart()
  router.push('/orders')
}
</script>

<style scoped>
.checkout-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.checkout-page h1 {
  margin-bottom: 24px;
  color: #333;
}

.checkout-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 24px;
}

.checkout-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-section {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 24px;
}

.form-section h2 {
  font-size: 1.2rem;
  margin-bottom: 20px;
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

.form-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;
}

.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.payment-option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
}

.payment-option:hover {
  border-color: #ee4d2d;
  background: #fff5f2;
}

.payment-option input[type="radio"] {
  cursor: pointer;
}

.btn-place-order {
  width: 100%;
  padding: 16px;
  background: #ee4d2d;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-place-order:hover {
  background: #d73211;
}

.order-summary {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 24px;
  height: fit-content;
  position: sticky;
  top: 180px;
}

.order-summary h2 {
  font-size: 1.2rem;
  margin-bottom: 20px;
  color: #333;
}

.summary-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
  max-height: 400px;
  overflow-y: auto;
}

.summary-item {
  display: grid;
  grid-template-columns: 60px 1fr auto;
  gap: 12px;
  align-items: center;
}

.summary-item img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 4px;
}

.item-details {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.item-name {
  font-size: 0.9rem;
  color: #333;
}

.item-qty {
  font-size: 0.85rem;
  color: #666;
}

.item-price {
  font-weight: bold;
  color: #ee4d2d;
}

.summary-totals {
  border-top: 1px solid #e0e0e0;
  padding-top: 16px;
}

.total-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  color: #666;
}

.total-row.final {
  font-size: 1.3rem;
  font-weight: bold;
  color: #333;
  padding-top: 12px;
  border-top: 1px solid #e0e0e0;
  margin-top: 12px;
}

@media (max-width: 768px) {
  .checkout-content {
    grid-template-columns: 1fr;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
