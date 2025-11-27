<template>
  <div class="product-card">
    <div class="image-wrapper">
      <img :src="product.image" :alt="product.name" />
      <div v-if="product.discount" class="discount-badge">
        -{{ product.discount }}%
      </div>
    </div>

    <div class="product-info">
      <h3>{{ product.name }}</h3>

      <div class="price-section">
        <span class="price">R$ {{ product.price.toFixed(2) }}</span>
        <span v-if="product.oldPrice" class="old-price">
          R$ {{ product.oldPrice.toFixed(2) }}
        </span>
      </div>

      <div v-if="product.rating" class="rating">
        ⭐ {{ product.rating }}
        <span v-if="product.reviews">({{ product.reviews.length }} avaliações)</span>
      </div>

      <router-link
        :to="`/product/${product.id}`"
        class="btn-details"
      >
        Ver Detalhes
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '../stores/products'

defineProps<{
  product: Product
}>()
</script>

<style scoped>
.product-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  background: white;
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.image-wrapper {
  position: relative;
  width: 100%;
  padding-top: 100%;
  overflow: hidden;
  background: #f5f5f5;
}

.image-wrapper img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.discount-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  background: #ee4d2d;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.85rem;
  font-weight: bold;
}

.product-info {
  padding: 12px;
}

.product-info h3 {
  font-size: 0.95rem;
  margin: 0 0 8px 0;
  color: #333;
  height: 40px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.price-section {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.price {
  font-size: 1.2rem;
  color: #ee4d2d;
  font-weight: bold;
}

.old-price {
  font-size: 0.9rem;
  color: #999;
  text-decoration: line-through;
}

.rating {
  font-size: 0.85rem;
  color: #666;
  margin-bottom: 8px;
}

.btn-details {
  display: inline-block;
  width: 100%;
  padding: 8px;
  background: #ee4d2d;
  color: white;
  text-align: center;
  text-decoration: none;
  border-radius: 4px;
  font-size: 0.9rem;
  transition: background 0.3s;
}

.btn-details:hover {
  background: #d73211;
}
</style>
