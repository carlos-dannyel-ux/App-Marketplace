<template>
  <div class="home">
    <PromoCarousel />

    <div class="filters-section">
      <select v-model="selectedCategory" class="filter-select">
        <option value="">Todas as Categorias</option>
        <option v-for="cat in productsStore.categories" :key="cat" :value="cat">
          {{ cat }}
        </option>
      </select>

      <select v-model="sortKey" class="filter-select">
        <option value="relevance">Mais Relevantes</option>
        <option value="priceAsc">Preço: Menor para Maior</option>
        <option value="priceDesc">Preço: Maior para Menor</option>
        <option value="discount">Maior Desconto</option>
      </select>
    </div>

    <div class="products-grid">
      <ProductCard
        v-for="product in filteredAndSorted"
        :key="product.id"
        :product="product"
      />
    </div>

    <div v-if="filteredAndSorted.length === 0" class="no-results">
      <p>Nenhum produto encontrado.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'
import PromoCarousel from '../components/PromoCarousel.vue'
import { useProductsStore } from '../stores/products'

const route = useRoute()
const productsStore = useProductsStore()

const selectedCategory = ref('')
const sortKey = ref('relevance')
const searchQuery = ref('')

onMounted(() => {
  if (route.query.category) {
    selectedCategory.value = route.query.category as string
  }
  if (route.query.search) {
    searchQuery.value = route.query.search as string
  }
})

const filteredAndSorted = computed(() => {
  let list = productsStore.products

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    )
  }

  if (selectedCategory.value) {
    list = list.filter(p => p.category === selectedCategory.value)
  }

  const sorted = [...list]

  if (sortKey.value === 'priceAsc') {
    sorted.sort((a, b) => a.price - b.price)
  } else if (sortKey.value === 'priceDesc') {
    sorted.sort((a, b) => b.price - a.price)
  } else if (sortKey.value === 'discount') {
    sorted.sort((a, b) => (b.discount || 0) - (a.discount || 0))
  }

  return sorted
})
</script>

<style scoped>
.home {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.filters-section {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.filter-select {
  padding: 10px 16px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 0.95rem;
  background: white;
  cursor: pointer;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}

.no-results {
  text-align: center;
  padding: 60px 20px;
  color: #999;
}

@media (max-width: 768px) {
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
}
</style>
