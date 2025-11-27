import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const CART_STORAGE_KEY = 'shopee-cart'

export interface CartItem {
  id: number
  name: string
  price: number
  image: string
  quantity: number
  selectedColor?: string
  selectedSize?: string
}

export const useCartStore = defineStore('cart', () => {
  const cart = ref<CartItem[]>(JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]'))

  const cartCount = computed(() => cart.value.length)

  const cartTotal = computed(() => {
    return cart.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  })

  function addToCart(product: any) {
    const existingItem = cart.value.find(item =>
      item.id === product.id &&
      item.selectedColor === product.selectedColor &&
      item.selectedSize === product.selectedSize
    )

    if (existingItem) {
      existingItem.quantity++
    } else {
      cart.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
        selectedColor: product.selectedColor,
        selectedSize: product.selectedSize
      })
    }

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.value))
  }

  function removeFromCart(productId: number) {
    cart.value = cart.value.filter(item => item.id !== productId)
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.value))
  }

  function updateQuantity(productId: number, quantity: number) {
    const item = cart.value.find(item => item.id === productId)
    if (item) {
      item.quantity = quantity
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.value))
    }
  }

  function clearCart() {
    cart.value = []
    localStorage.removeItem(CART_STORAGE_KEY)
  }

  return {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  }
})
