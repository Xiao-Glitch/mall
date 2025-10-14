<template>
  <!-- 购物车页 -->
  <div class="container" key="cart">
    <div class="page-header">
      <h1>我的购物车</h1>
      <p>查看和管理您的购物车商品</p>
    </div>

    <div v-if="isLogin" class="cart-container">
      <div class="cart-items">
        <template v-if="cartStore.isEmpty">
          <transition-group name="slide-up">
            <div v-for="item in cartItems" :key="item.id" class="cart-item">
              <img :src="item.image" :alt="item.name" class="cart-item-image" />
              <div class="cart-item-details">
                <h3 class="cart-item-title">{{ item.name }}</h3>
                <div class="cart-item-price">¥{{ item.price.toFixed(2) }}</div>
                <div class="cart-item-actions">
                  <div class="quantity-selector">
                    <button
                      class="quantity-btn"
                      @click="cartStore.updateQuantity(item.id, item.quantity - 1)"
                    >
                      -
                    </button>
                    <input
                      type="text"
                      class="quantity-input"
                      v-model.number="item.quantity"
                      @change="cartStore.updateQuantity(item.id, item.quantity)"
                    />
                    <button
                      class="quantity-btn"
                      @click="cartStore.updateQuantity(item.id, item.quantity + 1)"
                    >
                      +
                    </button>
                  </div>
                  <button class="remove-btn" @click="cartStore.removeFromCart(item.id)">
                    <i class="fas fa-trash"></i>
                    删除
                  </button>
                </div>
              </div>
            </div>
          </transition-group>
        </template>
        <div v-else class="empty-state">
          <i class="fas fa-shopping-cart"></i>
          <h3>购物车空空如也</h3>
          <p>快去挑选您喜欢的商品吧</p>
          <button class="banner-btn" @click="$router.replace('/')">去逛逛</button>
        </div>
      </div>

      <div class="cart-summary">
        <h3 class="summary-title">订单摘要</h3>

        <div class="summary-row">
          <span>商品总价</span>
          <span>¥{{ cartStore.subtotal.toFixed(2) }}</span>
        </div>

        <div class="summary-row">
          <span>运费</span>
          <span>¥0.00</span>
        </div>

        <div class="summary-row">
          <span>折扣</span>
          <span>-¥{{ cartStore.discountAmount.toFixed(2) }}</span>
        </div>

        <div class="summary-row summary-total">
          <span>总计</span>
          <span>¥{{ cartStore.total.toFixed(2) }}</span>
        </div>

        <button class="checkout-btn" @click="checkout">结算</button>
        <button
          class="checkout-btn"
          @click="$router.replace('/')"
          style="background: white; color: var(--primary); border: 1px solid var(--primary)"
        >
          继续购物
        </button>
      </div>
    </div>

    <Dialog v-else></Dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cartStore'
import Dialog from '../components/Dialog.vue'
const cartStore = useCartStore()
const router = useRouter()
const cartItems = cartStore.items
const isLogin = localStorage.getItem('isLogin')
const checkout = () => {
  // cartStore.checkout()
  if (cartStore.error) {
    console.log('error', cartStore.error)
    // alert(cartStore.error)
  } else {
    if (!cartStore.isEmpty) {
      alert('购物车为空，无法结算')
    } else {
      setTimeout(() => {
        alert('正在跳转到结算页面')
        cartStore.buyNowItem = null
        router.replace('/cart/securities')
      }, 1000)
    }
  }
}

// console.log('cartStore', cartItems)
</script>

<style lang="scss" scoped>
/* 购物车页面 */
.cart-container {
  display: flex;
  gap: 30px;

  .cart-items {
    flex: 1;
  }
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: white;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  i {
    font-size: 60px;
    color: var(--gray);
    margin-bottom: 20px;
  }
  h3 {
    font-size: 24px;
    margin-bottom: 15px;
  }
  p {
    color: var(--gray);
    margin-bottom: 30px;
    max-width: 500px;
    margin-left: auto;
    margin-right: auto;
  }
}

.cart-summary {
  width: 350px;
  background: white;
  border-radius: var(--radius);
  padding: 25px;
  box-shadow: var(--shadow);
  height: fit-content;
}

.cart-item {
  display: flex;
  background: white;
  border-radius: var(--radius);
  padding: 20px;
  box-shadow: var(--shadow);
  margin-bottom: 20px;
  gap: 20px;
}

.cart-item-image {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: var(--radius-sm);
}

.cart-item-details {
  flex: 1;
}

.cart-item-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
}

.cart-item-price {
  color: var(--primary);
  font-weight: 700;
  font-size: 18px;
  margin-bottom: 15px;
}

.cart-item-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.quantity-selector {
  display: flex;
  align-items: center;
  border: 1px solid var(--light-gray);
  border-radius: var(--radius-sm);
}

.quantity-btn {
  width: 32px;
  height: 32px;
  background: white;
  border: none;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.quantity-input {
  width: 40px;
  height: 32px;
  border: none;
  text-align: center;
  font-size: 16px;
}

.remove-btn {
  background: none;
  border: none;
  color: var(--error);
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  font-weight: 500;
}

.summary-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid var(--light-gray);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

.summary-total {
  font-weight: 700;
  font-size: 20px;
  margin: 20px 0;
  padding-top: 20px;
  border-top: 1px solid var(--light-gray);
}

.checkout-btn {
  width: 100%;
  background: var(--primary);
  color: white;
  border: none;
  padding: 15px;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: var(--transition);
  margin-top: 10px;
  &:hover {
    background: var(--lightPrimary);
  }
}
</style>
