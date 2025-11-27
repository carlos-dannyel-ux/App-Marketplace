import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Product {
  id: number
  name: string
  description: string
  price: number
  oldPrice?: number
  discount?: number
  image: string
  images?: string[]
  category: string
  colors?: string[]
  sizes?: string[]
  rating?: number
  reviews?: Review[]
}

export interface Review {
  id: number
  user: string
  rating: number
  comment: string
  date: string
}

export const useProductsStore = defineStore('products', () => {
  const products = ref<Product[]>([
    {
      id: 1,
      name: 'Tênis Esportivo Premium',
      description: 'Tênis esportivo confortável e durável, ideal para corridas e caminhadas.',
      price: 189.90,
      oldPrice: 299.90,
      discount: 37,
      image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
      images: [
        'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
        'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400'
      ],
      category: 'Moda',
      colors: ['Preto', 'Branco', 'Azul'],
      sizes: ['38', '39', '40', '41', '42'],
      rating: 4.5,
      reviews: [
        { id: 1, user: 'João Silva', rating: 5, comment: 'Excelente qualidade!', date: '2025-01-15' },
        { id: 2, user: 'Maria Santos', rating: 4, comment: 'Muito confortável', date: '2025-01-10' }
      ]
    },
    {
      id: 2,
      name: 'Fone de Ouvido Bluetooth',
      description: 'Fone sem fio com cancelamento de ruído e bateria de longa duração.',
      price: 299.90,
      oldPrice: 499.90,
      discount: 40,
      image: 'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&w=400',
      images: [
        'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&w=400'
      ],
      category: 'Tecnologia',
      colors: ['Preto', 'Branco'],
      rating: 4.8,
      reviews: []
    },
    {
      id: 3,
      name: 'Relógio Smartwatch',
      description: 'Smartwatch com monitor cardíaco, GPS e resistência à água.',
      price: 449.90,
      oldPrice: 699.90,
      discount: 36,
      image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Tecnologia',
      colors: ['Preto', 'Prata', 'Dourado'],
      rating: 4.6
    },
    {
      id: 4,
      name: 'Mochila Executiva',
      description: 'Mochila moderna com compartimento para notebook até 15.6".',
      price: 159.90,
      image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Moda',
      colors: ['Preto', 'Cinza'],
      rating: 4.3
    },
    {
      id: 5,
      name: 'Kit Skincare Facial',
      description: 'Kit completo de cuidados faciais com produtos premium.',
      price: 129.90,
      oldPrice: 199.90,
      discount: 35,
      image: 'https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Beleza',
      rating: 4.7
    },
    {
      id: 6,
      name: 'Luminária LED Inteligente',
      description: 'Luminária com controle por app e múltiplas cores.',
      price: 89.90,
      image: 'https://images.pexels.com/photos/1129413/pexels-photo-1129413.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Casa',
      rating: 4.4
    },
    {
      id: 7,
      name: 'Cafeteira Elétrica',
      description: 'Cafeteira automática com timer programável.',
      price: 249.90,
      oldPrice: 349.90,
      discount: 29,
      image: 'https://images.pexels.com/photos/6205509/pexels-photo-6205509.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Casa',
      rating: 4.5
    },
    {
      id: 8,
      name: 'Conjunto de Panelas',
      description: 'Conjunto com 5 panelas antiaderentes.',
      price: 199.90,
      image: 'https://images.pexels.com/photos/4099354/pexels-photo-4099354.jpeg?auto=compress&cs=tinysrgb&w=400',
      category: 'Casa',
      rating: 4.2
    }
  ])

  const categories = ref<string[]>(['Moda', 'Tecnologia', 'Beleza', 'Casa', 'Esportes'])

  function getProductById(id: number) {
    return products.value.find(p => p.id === id)
  }

  return {
    products,
    categories,
    getProductById
  }
})
