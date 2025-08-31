import { defineStore } from 'pinia'
import type { Product, CartItem } from '../types'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
    buyNowItem: null as CartItem | null,
    discountCode: null as string | null,
    discountPercentage: 0,
    shippingCost: 0,
    taxRate: 0,
    isLoading: false,
    error: null as string | null,
    saveTimeout: null as number | null, // 修改为 number 类型
  }),

  getters: {
    totalItems(): number {
      return this.items.reduce((total, item) => total + item.quantity, 0)
    },

    subtotal(): number {
      return this.items.reduce((total, item) => total + item.price * item.quantity, 0)
    },

    discountAmount(): number {
      return this.subtotal * this.discountPercentage
    },

    taxAmount(): number {
      return (this.subtotal - this.discountAmount) * this.taxRate
    },

    total(): number {
      return this.subtotal - this.discountAmount + this.taxAmount + this.shippingCost
    },

    isEmpty(): boolean {
      return this.items.length ? true : false
    },
  },

  actions: {
    initializeCart() {
      const savedCart = localStorage.getItem('cart')
      if (savedCart) {
        try {
          this.items = JSON.parse(savedCart)
        } catch (error) {
          console.error('Error parsing cart data:', error)
          this.error = '加载购物车数据失败'
          this.items = []
        }
      }
    },

    addToCart(product: Product, quantity: number = 1) {
      const existingIndex = this.items.findIndex((item) => item.id === product.id)

      if (existingIndex !== -1) {
        const updatedItem = {
          ...this.items[existingIndex],
          quantity: this.items[existingIndex].quantity + quantity,
        }
        this.items.splice(existingIndex, 1, updatedItem)
      } else {
        this.items.push({ ...product, quantity })
      }

      this.saveToLocalStorage()
    },

    removeFromCart(productId: number) {
      const index = this.items.findIndex((item) => item.id === productId)
      if (index !== -1) {
        this.items.splice(index, 1)
        this.saveToLocalStorage()
      }
    },

    updateQuantity(productId: number, quantity: number) {
      const item = this.items.find((item) => item.id === productId)
      if (item) {
        item.quantity = Math.max(1, quantity)
        this.saveToLocalStorage()
      }
    },

    applyDiscountCode(code: string) {
      const discountMap: Record<string, number> = {
        SAVE10: 0.1,
        SAVE20: 0.2,
        SUMMER25: 0.25,
        WINTER30: 0.3,
      }

      if (discountMap[code]) {
        this.discountCode = code
        this.discountPercentage = discountMap[code]
        this.error = null
        return true
      }
      return false
    },

    clearDiscount() {
      this.discountCode = null
      this.discountPercentage = 0
      this.error = null
    },

    saveToLocalStorage() {
      // 使用 window.setTimeout 确保返回 number 类型
      if (this.saveTimeout !== null) {
        window.clearTimeout(this.saveTimeout)
      }

      this.saveTimeout = window.setTimeout(() => {
        localStorage.setItem('cart', JSON.stringify(this.items))
        this.saveTimeout = null
      }, 500)
    },

    clearCart() {
      this.items = []
      this.discountCode = null
      this.discountPercentage = 0
      localStorage.removeItem('cart')
    },

    async checkout() {
      try {
        if (!this.isEmpty) {
          this.error = '购物车为空，无法结算'
          return false
        }

        this.isLoading = true
        this.error = null

        // 模拟API调用
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // 清空购物车
        this.clearCart()
        return true
      } catch (error: any) {
        this.error = error.message || '结算过程中出现错误，请稍后重试'
        console.error('Checkout error:', error)
        return false
      } finally {
        this.isLoading = false
      }
    },
    setBuyNow(product: Product, quantity: number = 1) {
      this.buyNowItem = { ...product, quantity }
    },
    clearBuyNow() {
      this.buyNowItem = null
    },
  },
})
