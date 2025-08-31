// 文件: stores/appStore.ts
import { defineStore } from 'pinia'

export const useAppStore = defineStore('app', {
  state: () => ({
    currentPage: 'home' as string,
    currentCategory: 'women' as string,
    // 其他状态...
  }),

  actions: {
    // 导航到指定页面和分类
    navigateTo(page: string, category: string | null = null) {
      this.currentPage = page
      if (category) {
        this.currentCategory = category
      }
    },
  },
})
