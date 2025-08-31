import { createApp } from 'vue'
import { createPinia } from 'pinia'

import '@/assets/base.scss'
import '@/assets/common.scss'

import App from './App.vue'
import router from './router'
import { useProductStore } from './stores/products'
import { useCartStore } from './stores/cartStore'
import { useUserStore } from './stores/userInfo'

const app = createApp(App)

app.use(createPinia())
app.use(router)

const productStore = useProductStore()
const cartStore = useCartStore()
const userStore = useUserStore()

// 获取初始数据
productStore.fetchProducts()
cartStore.initializeCart()
userStore.initializeUser()

app.mount('#app')
