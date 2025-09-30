import { defineStore } from 'pinia'
import type { Product } from '../types'

export const useSearchStore = defineStore('search', {
  state: () => ({
    searchProducts: [] as Product[],
  }),
})
