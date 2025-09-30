<template>
  <div v-if="currentPage === 'products'" class="container" key="products">
    <div class="page-header">
      <h1>所有商品</h1>
      <p>探索我们所有的精选商品</p>
    </div>

    <div v-if="isLogin" class="products-grid">
      <div v-for="product in items" :key="product.id" class="product-card">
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
            <button class="add-to-cart" @click="addToCart(product)">
              <i class="fas fa-shopping-cart"></i>
              加入购物车
            </button>
            <button class="favorite-btn">
              <i class="far fa-heart"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
    <Dialog v-else></Dialog>
  </div>
</template>

<script setup lang="ts">
import Dialog from '../components/Dialog.vue'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cartStore'
import { useRouter } from 'vue-router'
import { useSearchStore } from '../stores/search'
import { watch, watchEffect, ref, toRefs } from 'vue'
import { storeToRefs } from 'pinia'
import type { Product } from '../types'
const router = useRouter()
const cartStore = useCartStore()
const searchStore = useSearchStore()
const { searchProducts } = storeToRefs(searchStore)

const isLogin = JSON.parse(localStorage.getItem('isLogin') || 'false')
const { products } = useProductStore()
const items = ref()
const addToCart = (product:Product) => {
  if (isLogin) {
    cartStore.addToCart(product)
    alert('加入购物车成功！')
  }
}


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

const currentPage = 'products'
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
}

.add-to-cart:hover {
  background: var(--lightPrimary);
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
</style>
