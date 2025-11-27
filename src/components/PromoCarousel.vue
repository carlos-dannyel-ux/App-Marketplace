<template>
  <div class="carousel-wrapper">
    <div class="carousel" :style="{ transform: `translateX(-${current * 100}%)` }">
      <div v-for="(promo, index) in promotions" :key="index" class="slide">
        <img :src="promo.image" :alt="promo.alt" />
      </div>
    </div>

    <button class="nav-btn prev" @click="prev">‹</button>
    <button class="nav-btn next" @click="next">›</button>

    <div class="dots">
      <span
        v-for="(_promo, index) in promotions"
        :key="index"
        :class="{ active: current === index }"
        @click="current = index"
      ></span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const promotions = ref([
  { image: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Promoção 1' },
  { image: 'https://images.pexels.com/photos/5625120/pexels-photo-5625120.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Promoção 2' },
  { image: 'https://images.pexels.com/photos/6214476/pexels-photo-6214476.jpeg?auto=compress&cs=tinysrgb&w=1200', alt: 'Promoção 3' }
])

const current = ref(0)
let interval: any = null

function next() {
  current.value = (current.value + 1) % promotions.value.length
}

function prev() {
  current.value = current.value === 0 ? promotions.value.length - 1 : current.value - 1
}

onMounted(() => {
  interval = setInterval(next, 5000)
})

onUnmounted(() => {
  if (interval) clearInterval(interval)
})
</script>

<style scoped>
.carousel-wrapper {
  position: relative;
  width: 100%;
  height: 300px;
  overflow: hidden;
  border-radius: 8px;
  margin-bottom: 24px;
}

.carousel {
  display: flex;
  height: 100%;
  transition: transform 0.5s ease-in-out;
}

.slide {
  min-width: 100%;
  height: 100%;
}

.slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  font-size: 2rem;
  padding: 8px 16px;
  cursor: pointer;
  transition: background 0.3s;
}

.nav-btn:hover {
  background: rgba(0, 0, 0, 0.7);
}

.prev {
  left: 10px;
}

.next {
  right: 10px;
}

.dots {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
}

.dots span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: background 0.3s;
}

.dots span.active {
  background: white;
}

@media (max-width: 768px) {
  .carousel-wrapper {
    height: 200px;
  }

  .nav-btn {
    font-size: 1.5rem;
    padding: 4px 12px;
  }
}
</style>
