<template>
  <div class="featured-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">热销商品</h2>
        <a href="#products" history="replace" class="view-all">
          查看全部
          <i class="fas fa-arrow-right"></i>
        </a>
      </div>
    </div>
    <div class="container">
      <div class="products-grid">
        <div v-for="product in featuredProducts" :key="product.id" class="product-card">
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

              <button class="add-to-cart" @click="addToCart(product)">
                <i class="fas fa-shopping-cart"></i>
                加入购物车
              </button>
              <!-- <button class="favorite-btn">
                <i class="far fa-heart"></i>
              </button> -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- 新品上市 -->
  <div class="container">
    <div class="featured-section">
      <div class="section-header">
        <h2 class="section-title">新品上市</h2>
        <a href="#products" history="replace" class="view-all">
          查看全部
          <i class="fas fa-arrow-right"></i>
        </a>
      </div>
      <div class="products-grid">
        <div v-for="product in newProducts" :key="product.id" class="product-card">
          <div class="product-badge">新品</div>
          <img
            :src="product.image"
            :alt="product.name"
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
            class="product-image"
          />
          <div class="product-info">
            <h3 class="product-title">{{ product.name }}</h3>
            <div class="product-price">
              <span class="current-price">¥{{ product.price.toFixed(2) }}</span>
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

              <button class="add-to-cart" @click="addToCart(product)">
                <i class="fas fa-shopping-cart"></i>
                加入购物车
              </button>
              <!-- <button class="favorite-btn">
                <i class="far fa-heart"></i>
              </button> -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <products id="products"></products>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cartStore'
import Products from '../components/Products.vue'
import type { Product } from '@/types'
const router = useRouter()
const productStore = useProductStore()
const newProducts = productStore.newProducts
const featuredProducts = productStore.featuredProducts
const cartStore = useCartStore()
const isLogin = localStorage.getItem('isLogin')
const addToCart = (product: Product) => {
  if (isLogin) {
    cartStore.addToCart(product)
    alert('加入购物车成功！')
  }
}
</script>

<style scoped lang="scss">
/* 首页特色区 */
.featured-section {
  margin: 60px 0;
}
.products-grid {
  margin: 0 auto;
  display: grid;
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
  // overflow: hidden;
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


.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.section-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--dark);
}

.view-all {
  color: var(--primary);
  text-decoration: none;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 5px;
}
.products-grid {
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 30px;
}
</style>
