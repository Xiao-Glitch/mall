<template>
  <Header></Header>
  <div class="container">
    <div class="featured-section">
      <div class="section-header">
        <h2 class="section-title">
          {{ query.name }}
        </h2>
        <p>{{ query.description }}</p>
      </div>
      <div class="products-grid">
        <div v-for="product in productList" :key="product.id" class="product-card">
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
              <button class="add-to-cart" @click="cartStore.addToCart(product)">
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
    </div>
  </div>
</template>

<script setup lang="ts">
import Header from '../components/Header.vue'
import { useRoute, useRouter } from 'vue-router'
import { toRefs } from 'vue'
import { ref, watch } from 'vue'
import { useProductStore } from '../stores/products'
import { useCartStore } from '../stores/cartStore'
const isLogin = localStorage.getItem('isLogin')
const productStore = useProductStore()
const cartStore = useCartStore()
const route = useRoute()
const router = useRouter()

let { query } = toRefs(route)

const categoriesId = ref(query.value.id)

// console.log(categoriesId.value)

// 获取指定分类的商品
function categoryProducts() {
  return productStore.products.filter((product) => product.category === categoriesId.value)
}

const productList = ref(categoryProducts())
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
  width: 355px;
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
  width: 300px;
  display: flex;
  justify-content: space-between;
  gap: 20px;
  font-size: 20px;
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
/* 首页特色区 */
.featured-section {
  margin: 60px 0;
}
.products-grid {
  margin: 0 auto;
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
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-hover);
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
}

.favorite-btn:hover {
  background: #fff0f3;
  border-color: var(--primary);
  color: var(--primary);
}

.section-header {
  align-items: center;
  margin-bottom: 40px;
  h2 {
    text-align: center;
    font-size: 36px;
    color: var(--dark);
    margin-bottom: 15px;
  }
  p {
    text-align: center;
    color: var(--gray);
    max-width: 600px;
    margin: 0 auto;
  }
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
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}
</style>
