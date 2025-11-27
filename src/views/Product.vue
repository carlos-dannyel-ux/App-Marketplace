<template>
  <div v-if="product" class="product-page">
    <div class="product-images">
      <img :src="selectedImage" :alt="product.name" class="main-image" />

      <div v-if="product.images && product.images.length > 1" class="thumbnails">
        <img
          v-for="(img, index) in product.images"
          :key="index"
          :src="img"
          :class="{ active: img === selectedImage }"
          @click="selectedImage = img"
        />
      </div>
    </div>

    <div class="product-info">
      <h1>{{ product.name }}</h1>

      <div class="rating-section" v-if="product.rating">
        <span class="rating">⭐ {{ product.rating }}</span>
        <span v-if="product.reviews" class="reviews-count">
          ({{ product.reviews.length }} avaliações)
        </span>
      </div>

      <div class="price-section">
        <span class="price">R$ {{ product.price.toFixed(2) }}</span>
        <div v-if="product.oldPrice" class="discount-info">
          <span class="old-price">R$ {{ product.oldPrice.toFixed(2) }}</span>
          <span class="discount-badge">-{{ product.discount }}%</span>
        </div>
      </div>

      <p class="description">{{ product.description }}</p>

      <div v-if="product.colors" class="variants-section">
        <label>Cor:</label>
        <div class="variants">
          <button
            v-for="color in product.colors"
            :key="color"
            :class="{ active: selectedColor === color }"
            @click="selectedColor = color"
          >
            {{ color }}
          </button>
        </div>
      </div>

      <div v-if="product.sizes" class="variants-section">
        <label>Tamanho:</label>
        <div class="variants">
          <button
            v-for="size in product.sizes"
            :key="size"
            :class="{ active: selectedSize === size }"
            @click="selectedSize = size"
          >
            {{ size }}
          </button>
        </div>
      </div>

      <div class="quantity-section">
        <label>Quantidade:</label>
        <input type="number" v-model.number="quantity" min="1" />
      </div>

      <div class="actions">
        <button @click="addToCart" class="btn-add-cart">
          🛒 Adicionar ao Carrinho
        </button>
        <button @click="buyNow" class="btn-buy-now">
          Comprar Agora
        </button>
      </div>

      <div v-if="product.reviews && product.reviews.length > 0" class="reviews-section">
        <h3>Avaliações</h3>
        <div v-for="review in product.reviews" :key="review.id" class="review">
          <div class="review-header">
            <strong>{{ review.user }}</strong>
            <span class="review-rating">⭐ {{ review.rating }}</span>
          </div>
          <p>{{ review.comment }}</p>
          <span class="review-date">{{ formatDate(review.date) }}</span>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="loading">
    <p>Carregando produto...</p>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '../stores/products'
import { useCartStore } from '../stores/cart'

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()
const cartStore = useCartStore()

const product = computed(() =>
  productsStore.getProductById(Number(route.params.id))
)

const selectedImage = ref('')
const selectedColor = ref('')
const selectedSize = ref('')
const quantity = ref(1)

onMounted(() => {
  if (product.value) {
    selectedImage.value = product.value.image
    if (product.value.colors && product.value.colors.length > 0) {
      selectedColor.value = product.value.colors[0] || ''
    }
    if (product.value.sizes && product.value.sizes.length > 0) {
      selectedSize.value = product.value.sizes[0] || ''
    }
  }
})

function addToCart() {
  if (!product.value) return

  cartStore.addToCart({
    ...product.value,
    selectedColor: selectedColor.value,
    selectedSize: selectedSize.value,
    quantity: quantity.value
  })

  alert('Produto adicionado ao carrinho!')
}

function buyNow() {
  addToCart()
  router.push('/cart')
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('pt-BR')
}
</script>

<style scoped>
.product-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.product-images {
  position: sticky;
  top: 180px;
  height: fit-content;
}

.main-image {
  width: 100%;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.thumbnails {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.thumbnails img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  border: 2px solid transparent;
  cursor: pointer;
  transition: border-color 0.3s;
}

.thumbnails img:hover,
.thumbnails img.active {
  border-color: #ee4d2d;
}

.product-info h1 {
  font-size: 1.5rem;
  margin-bottom: 12px;
  color: #333;
}

.rating-section {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.rating {
  color: #666;
}

.reviews-count {
  color: #999;
  font-size: 0.9rem;
}

.price-section {
  background: #f5f5f5;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 16px;
}

.price {
  font-size: 2rem;
  color: #ee4d2d;
  font-weight: bold;
}

.discount-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 8px;
}

.old-price {
  color: #999;
  text-decoration: line-through;
  font-size: 1.1rem;
}

.discount-badge {
  background: #ee4d2d;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.9rem;
}

.description {
  color: #666;
  line-height: 1.6;
  margin-bottom: 24px;
}

.variants-section {
  margin-bottom: 20px;
}

.variants-section label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

.variants {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.variants button {
  padding: 8px 16px;
  border: 1px solid #e0e0e0;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
}

.variants button:hover {
  border-color: #ee4d2d;
}

.variants button.active {
  border-color: #ee4d2d;
  background: #fff5f2;
  color: #ee4d2d;
}

.quantity-section {
  margin-bottom: 24px;
}

.quantity-section label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

.quantity-section input {
  width: 100px;
  padding: 8px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 1rem;
}

.actions {
  display: flex;
  gap: 12px;
  margin-bottom: 40px;
}

.actions button {
  flex: 1;
  padding: 14px;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-add-cart {
  background: #fff;
  color: #ee4d2d;
  border: 1px solid #ee4d2d;
}

.btn-add-cart:hover {
  background: #fff5f2;
}

.btn-buy-now {
  background: #ee4d2d;
  color: white;
}

.btn-buy-now:hover {
  background: #d73211;
}

.reviews-section {
  border-top: 1px solid #e0e0e0;
  padding-top: 24px;
}

.reviews-section h3 {
  margin-bottom: 16px;
}

.review {
  padding: 16px;
  background: #f5f5f5;
  border-radius: 8px;
  margin-bottom: 12px;
}

.review-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
}

.review-date {
  font-size: 0.85rem;
  color: #999;
}

.loading {
  text-align: center;
  padding: 60px;
  color: #999;
}

@media (max-width: 768px) {
  .product-page {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .product-images {
    position: static;
  }

  .actions {
    flex-direction: column;
  }
}
</style>
