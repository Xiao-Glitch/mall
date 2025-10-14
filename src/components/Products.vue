<template>
  <div v-if="cuentPage === 'products'" class="container" key="products">
    <div class="page-header">
      <h1>所有商品</h1>
      <p>探索我们所有的精选商品</p>
    </div>

    <template v-if="isLogin">
      <div class="products-grid">
      <div v-for="product in paginatedItems" :key="product.id" class="product-card">
        <div class="product-badge" v-if="product.discount">-{{ product.discount }}%</div>
        <img
          :src="product.image"
          :alt="product.name"
          class="product-image"
          @click="
            router.push({
              name: 'Items',
              query: {
                name: product.name,
                category: product.category,
                id: product.id,
                price: product.price,
                originalPrice: product.originalPrice,
                discount: product.discount,
                description: product.description,
              },
            })
          "
        />
        <div class="product-info">
          <h3 class="product-title">{{ product.name }}</h3>
          <div class="product-price">
            <span class="current-price">¥{{ product.price.toFixed(2) }}</span>
            <span class="original-price" v-if="product.originalPrice"
              >¥{{ product.originalPrice.toFixed(2) }}</span
            >
          </div>
          <div class="product-actions">
            <button class="add-to-cart" @click="
            router.push({
              name: 'Items',
              query: {
                name: product.name,
                category: product.category,
                id: product.id,
                price: product.price,
                originalPrice: product.originalPrice,
                discount: product.discount,
                description: product.description,
              },
            })">
              <i class="fas fa-eye"></i>
              查看商品
            </button>
            <!-- <button class="favorite-btn">
              <i class="far fa-heart"></i>
            </button> -->
            <button class="add-to-cart" @click="addToCart(product)">
              <i class="fas fa-shopping-cart"></i>
              加入购物车
            </button>
          </div>
        </div>
      </div>
      
    </div>
              <!-- 分页器 -->
    <div class="pagination">
      <button
        class="page-btn"
        :disabled="currentPage === 1"
        @click="updatePage(currentPage - 1)"
      >
        <i class="fas fa-chevron-left"></i>
      </button>

      <span class="page-info">
        {{ currentPage }} / {{ totalPages }}
      </span>

      <button
        class="page-btn"
        :disabled="currentPage === totalPages"
        @click="updatePage(currentPage + 1)"
      >
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>
    </template>
    
    <Dialog v-else></Dialog>

  </div>
</template>

<script setup lang="ts">
import Dialog from '../components/Dialog.vue'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cartStore'
import { useRouter } from 'vue-router'
import { useSearchStore } from '../stores/search'
import { watch, watchEffect, ref, toRefs, computed } from 'vue'
import { storeToRefs } from 'pinia'
import type { Product } from '../types'
const router = useRouter()
const cartStore = useCartStore()
const searchStore = useSearchStore()
const { searchProducts } = storeToRefs(searchStore)

const pageSize = 12
const currentPage = ref(1)
const paginatedItems = ref<Product[]>([])


const totalPages = computed(() => Math.ceil(items.value.length / pageSize))

const isLogin = JSON.parse(localStorage.getItem('isLogin') || 'false')
const { products } = useProductStore()
const items = ref<Product[]>([])
const addToCart = (product:Product) => {
  if (isLogin) {
    cartStore.addToCart(product)
    alert('加入购物车成功！')
  }
}

const updatePage = (page: number) => {
  if (page < 1 || page > totalPages.value) return
  currentPage.value = page
  const start = (page -1) * pageSize
  const end = start + pageSize
  paginatedItems.value = items.value.slice(start, end)
}

watch(
  items,
  (newVal) => {
    currentPage.value = 1
    updatePage(1)
  },
  { immediate: true}
)
watch(
  searchProducts,
  (newInput) => {
    if (newInput.length > 0) {
      items.value = newInput
      // console.log(items.value)

      // console.log(searchProducts.value)
    } else {
      items.value = products
      // console.log(items.value)
    }
  },
  { deep: true },
)

const cuentPage = 'products'
</script>

<style lang="scss" scoped>
.page-header {
  text-align: center;
  margin-bottom: 40px;
  h1 {
    font-size: 36px;
    color: var(--dark);
    margin-bottom: 15px;
  }
}
p {
  color: var(--gray);
  max-width: 600px;
  margin: 0 auto;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 50px;
}
.product-card {
  background: white;
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition);
  position: relative;
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-hover);
  }
}

.product-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--primary);
  color: white;
  padding: 5px 10px;
  border-radius: var(--radius-sm);
  font-size: 12px;
  font-weight: 600;
  z-index: 2;
}

.product-image {
  height: 200px;
  width: 100%;
  object-fit: cover;
  border-bottom: 1px solid var(--light-gray);
}

.product-info {
  padding: 20px;
}

.product-title {
  font-size: 18px;
  margin-bottom: 10px;
  height: 44px;
  overflow: hidden;
}

.product-price {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.current-price {
  font-size: 20px;
  font-weight: 700;
  color: var(--primary);
}

.original-price {
  font-size: 16px;
  color: var(--gray);
  text-decoration: line-through;
}

.product-actions {
  display: flex;
  gap: 10px;
}

.add-to-cart {
  flex: 1;
  background: var(--primary);
  color: white;
  border: none;
  padding: 10px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: var(--transition);
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  &:hover {
    background: var(--lightPrimary);
  }
}


.favorite-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--light-gray);
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition);
  &:hover {
    background: #fff0f3;
    border-color: var(--primary);
    color: var(--primary);
  }
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-top: 30px;
}

.page-btn {
  width: 36px;
  height: 36px;
  border: 1px solid var(--border-color);
  background: #fff;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: var(--transition);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-light);
  &:hover:not(:disabled) {
    border-color: var(--primary);
    color: var(--primary);
  }
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
}

.page-info {
  font-size: 14px;
  color: var(--gray);
  user-select: none;
}
</style>
