<template>
  <div class="header">
    <div class="container nav-container">
      <div>
        <a href="#" class="logo">
          <i class="fas fa-shopping-bag"></i>
          <span>精品商城</span>
        </a>
      </div>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
      <ul class="nav-links">
        <li>
          <router-link to="/">首页</router-link>
        </li>
        <li>
          <router-link
            :to="{
              replace: true,
              path: '/products',
              query: { id: 'clothing', name: '服装', description: '精选服装，展现优雅气质' },
            }"
          >
            服装
          </router-link>
        </li>
        <li>
          <router-link
            :to="{
              replace: true,
              path: '/products',
              query: { id: 'shoes', name: '鞋类', description: '舒适鞋靴，伴您行走天下' },
            }"
          >
            鞋类
          </router-link>
        </li>
        <li>
          <router-link
            :to="{
              replace: true,
              path: '/products',
              query: { id: 'beauty', name: '美妆', description: '专业护肤，焕发美丽光彩' },
            }"
          >
            美妆
          </router-link>
        </li>
        <li>
          <router-link
            :to="{
              replace: true,
              path: '/products',
              query: { id: 'accessories', name: '配饰', description: '精选配饰，点缀时尚生活' },
            }"
          >
            配饰
          </router-link>
        </li>
        <li>
          <router-link
            :to="{
              replace: true,
              path: '/products',
              query: { id: 'electronics', name: '电子产品', description: '智能科技，提升生活品质' },
            }"
          >
            电子产品
          </router-link>
        </li>
      </ul>

      <div class="nav-icons">
        <div>
          <input name="search" type="text" v-model="keyword" placeholder="请输入商品关键字" />
          <i id="search-icon" class="fas fa-search" @click="debouncedSearchProduct"></i>
        </div>
        <div class="cart-icon">
          <router-link to="/cart">
            <i class="fas fa-shopping-cart"> </i>
          </router-link>
          <span v-if="cartCount != 0 && isLogin" class="cart-count">
            {{ cartCount }}
          </span>
        </div>
        <div>
          <i class="fas fa-user" @click="debouncedShowInfo"></i>
        </div>
        <template v-if="status">
          <div class="dialog">
            <Dialog></Dialog>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, computed } from 'vue'
import { useDebounce, useThrottle } from '../hooks'
import { useProductStore } from '../stores/products'
import { useSearchStore } from '../stores/search'
import { useCartStore } from '../stores/cartStore'
import { useUserStore } from '../stores/userInfo'
import Dialog from '../components/Dialog.vue'
import { storeToRefs } from 'pinia'
const status = ref(false)
const cartStore = useCartStore()
const searchStore = useSearchStore()
const userStore = useUserStore()
const { searchProducts } = storeToRefs(searchStore)
const productStore = useProductStore()
const cartCount = ref(cartStore.items.length)
const isLogin = localStorage.getItem('isLogin')

onMounted(() => {
  searchProduct()
})

watch([cartStore.items], () => {
  cartCount.value = cartStore.items.length
})

const showInfo = () => {
  status.value = !status.value
}
const debouncedShowInfo = useDebounce(showInfo, 600)

const keyword = ref('')

const products = productStore.products

// 计算属性过滤
const filteredProducts = computed(() => {
  if (!keyword.value) return products
  return products.filter((item) => item.name.toLowerCase().includes(keyword.value.toLowerCase()))
})

const searchProduct = () => {
  if (!keyword.value) {
    searchProducts.value = []
  } else {
    searchProducts.value = products.filter((item) => item.name.includes(keyword.value))
    window.scrollTo({
      top: 1733,
      left: 0,
      behavior: 'smooth',
    })
  }
  keyword.value = ''
}

const debouncedSearchProduct = useDebounce(searchProduct, 500)
</script>

<style lang="scss" scoped>
.header {
  background-color: white;
  box-shadow: var(--shadow);
  position: sticky;
  top: 0;
  z-index: 100;
  .nav-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 0;
    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 24px;
      font-weight: 700;
      color: var(--primary);
      text-decoration: none;
      i {
        font-size: 28px;
      }
    }
  }
}

.nav-links {
  display: flex;
  justify-content: space-between;
  width: 380px;
  gap: 30px;
  list-style: none;
  a {
    text-decoration: none;
    color: var(--dark);
    font-weight: 500;
    transition: var(--transition);
    position: relative;
  }
  a:hover {
    color: var(--primary);
  }
  a::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background-color: var(--primary);
    transition: var(--transition);
  }
  a:hover::after {
    width: 100%;
  }
}

.nav-icons {
  position: relative;
  width: 300px;
  display: flex;
  justify-content: space-between;
  gap: 20px;
  font-size: 20px;
  input {
    width: 150px;
    padding: 10px;
    border: none;
    border-radius: 5px;
  }
  #search-icon {
    position: absolute;
    top: 10px;
    left: 122px;
    color: var(--dark);
    transition: var(--transition);
    cursor: pointer;
  }
  i {
    cursor: pointer;
    transition: var(--transition);
    color: var(--dark);
  }
  i:hover {
    color: var(--primary);
  }
}

.dialog {
  position: fixed;
  top: 52px;
  right: 275px;
}

.cart-icon {
  position: relative;
  .cart-count {
    position: absolute;
    top: -8px;
    right: -8px;
    background-color: var(--primary);
    color: white;
    font-size: 12px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
</style>
