<template>
  <div class="container">
    <div class="header">
      <div class="logo">
        <a href="/">精品商城</a>
      </div>
      <div class="breadcrumb">
        <router-link replace to="/cart">购物车</router-link>
        <i class="fas fa-chevron-right"></i>
        <span class="active">结算订单</span>
        <i class="fas fa-chevron-right"></i>
        <span>支付</span>
      </div>
    </div>

    <div v-if="isLogin" class="main-content">
      <!-- 左侧：订单详情 -->
      <div class="order-details">
        <!-- 配送信息 -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fas fa-shipping-fast"></i> 配送信息</h3>
          </div>

          <div class="row">
            <div class="form-group">
              <label class="form-label" for="name">收货人姓名</label>
              <input type="text" id="name" class="form-input" v-model="user.name" />
            </div>
            <div class="form-group">
              <label class="form-label" for="phone">联系电话</label>
              <input type="tel" id="phone" class="form-input" v-model="user.phone" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="address">收货地址</label>
            <input type="text" id="address" class="form-input" v-model="user.address" />
          </div>
        </div>

        <!-- 支付方式 -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fas fa-credit-card"></i> 支付方式</h3>
          </div>
          <div class="payment-methods">
            <div
              class="payment-card"
              :class="{ selected: selectedPayment === '信用卡' }"
              @click="selectPayment('信用卡')"
            >
              <i class="payment-icon fab fa-cc-visa"></i>
              <div class="payment-name">信用卡</div>
            </div>

            <div
              class="payment-card"
              :class="{ selected: selectedPayment === 'PayPal' }"
              @click="selectPayment('PayPal')"
            >
              <i class="payment-icon fab fa-paypal"></i>
              <div class="payment-name">PayPal</div>
            </div>

            <div
              class="payment-card"
              :class="{ selected: selectedPayment === '手机支付' }"
              @click="selectPayment('手机支付')"
            >
              <i class="payment-icon fas fa-mobile-alt"></i>
              <div class="payment-name">手机支付</div>
            </div>

            <div
              class="payment-card"
              :class="{ selected: selectedPayment === '货到付款' }"
              @click="selectPayment('货到付款')"
            >
              <i class="payment-icon fas fa-wallet"></i>
              <div class="payment-name">货到付款</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧：订单摘要 -->
      <div class="order-summary">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fas fa-receipt"></i> 订单摘要</h3>
          </div>

          <div class="order-items">
            <div v-for="item in cartItems" :key="item.id" class="order-item">
              <div class="item-img">
                <img :src="item.image" alt="" />
              </div>
              <div class="item-details">
                <div class="item-name">{{ item.name }}</div>
                <div class="item-meta">
                  <span>数量: {{ item.quantity }}</span>
                  <span>¥{{ item.price }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="price-summary">
            <div class="price-row">
              <span>商品小计</span>
              <span>¥{{ prices.toFixed(2) }}</span>
            </div>
            <div class="price-row total">
              <span>总计</span>
              <span>¥{{ prices.toFixed(2) }}</span>
            </div>
          </div>

          <button class="checkout-btn" @click="placeOrder()">
            <i class="fas fa-lock"></i> 确认支付
          </button>

          <div class="secure-payment">
            <i class="fas fa-lock"></i>
            <span>安全支付 · 256位SSL加密</span>
          </div>
        </div>
      </div>
    </div>
    
    <Dialog v-else></Dialog>
    <div class="copyright">
      <p>© 2025 精品商城 | 安全支付保障 | 7天无理由退货</p>
    </div>
  </div>

  <div class="toast-container"></div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, toRaw } from 'vue'
import { useCartStore } from '../stores/cartStore'
import { useRouter } from 'vue-router'
import Dialog from '@/components/Dialog.vue'
import type { CartItem } from '../types/index'
const router = useRouter()
const cartStore = useCartStore()
const cartItems = ref<CartItem[]>([])
const isLogin = localStorage.getItem('isLogin')

// 收货人信息
const user = reactive({
  name: '',
  phone: '',
  address: '',
})

// 拿立即支付数据
function buyNow () {
  const product = cartStore.buyNowItem
  if (product) {
    cartItems.value = [product]
    console.log(cartItems.value);
    // return product
  } else {
    // return useCartStore()
    cartStore.buyNowItem = null
    cartItems.value = cartStore.items
    console.log(cartStore.items)
  }    
}
onMounted(() => {
  buyNow()
})

// 支付方式
const selectedPayment = ref('信用卡')
function selectPayment(method: string) {
  selectedPayment.value = method
}

// 总价
const prices = computed(() => {
  return cartItems.value.reduce((total, item) => total + item.price * item.quantity, 0)
})

// 显示通知
function showToast(type: 'success' | 'error' | 'warning' | 'info', title: string, message: string) {
  const icons = {
    success: 'fas fa-check-circle',
    error: 'fas fa-times-circle',
    warning: 'fas fa-exclamation-triangle',
    info: 'fas fa-info-circle',
  }
  const toast = document.createElement('div')
  toast.className = `toast ${type}`
  toast.innerHTML = `
    <div class="toast-icon"><i class="${icons[type]}"></i></div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
  `
  const container = document.querySelector('.toast-container')
  if (container) {
    container.appendChild(toast)
  } else {
    console.error('Toast 未找到')
  }
  setTimeout(() => {
    toast.remove()
  }, 1500)
}

// 下单
function placeOrder() {
  if (!user.name || !user.phone || !user.address) {
    showToast('error', '信息不完整', '请填写收货人信息')
    return
  }

  const order = {
    id: Date.now(),
    items: toRaw(cartItems.value),
    user: { ...user },
    payment: selectedPayment.value,
    total: prices.value,
    createdAt: new Date().toLocaleString(),
  }

  const orders = JSON.parse(localStorage.getItem('orders') || '[]')
  orders.push(order)
  localStorage.setItem('orders', JSON.stringify(orders))

  showToast('success', '订单提交成功', '正在处理付款...')

  setTimeout(() => {
    showToast('success', '支付成功', '正在为你跳转至首页...')
    cartStore.checkout()
    router.replace('/')
  }, 2000)
}
</script>

<style lang="scss" scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 0;
    margin-bottom: 30px;
    border-bottom: 1px solid var(--border-color);
    .logo {
      font-size: 1.8rem;
      font-weight: bold;
      background: linear-gradient(to right, var(--lightPrimary), var(--primary));
      background-clip: text;
      -wbkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      display: flex;
      align-items: center;
      gap: 10px;
    }
  }
}

.breadcrumb {
  display: flex;
  gap: 10px;
  font-size: 0.9rem;
  color: #94a3b8;
  .active {
    color: #cbd5e1;
  }
}

.main-content {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 30px;
}

.order-details {
  display: flex;
  flex-direction: column;
  gap: 20px;
  .card {
    background: var(--card-bg);
    backdrop-filter: blur(10px);
    border-radius: 15px;
    padding: 25px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    border: 1px solid var(--border-color);
    margin-bottom: 25px;
    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
      padding-bottom: 15px;
      border-bottom: 1px solid var(--border-color);
      .card-title {
        font-size: 1.4rem;
        /* color: #e2e8f0; */
        display: flex;
        align-items: center;
        gap: 10px;
      }
    }
  }
}

.row {
  display: flex;
  gap: 15px;
}
.form-group {
  flex: 1;
  margin-bottom: 20px;
  .form-label {
    display: block;
    margin-bottom: 8px;
    font-weight: 500;
  }
  .form-input {
    width: 100%;
    padding: 14px;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    color: var(--text-light);
    font-size: 1rem;
    transition: all 0.3s;
    &:focus {
      outline: none;
      border-color: var(--gray);
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
    }
  }
}
.payment-methods {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 15px;
  margin-top: 20px;
  .payment-card {
    background: var(--primary);
    border-radius: 10px;
    padding: 15px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: 2px solid transparent;
    cursor: pointer;
    transition: all 0.3s;
    .selected {
      border-color: var(--success);
    }
    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
    }
  }
}
.payment-icon {
  font-size: 2rem;
  margin-bottom: 10px;
}

.payment-name {
  font-size: 0.9rem;
  font-weight: 500;
}

.order-items {
  margin-bottom: 20px;
}

.order-item {
  display: flex;
  gap: 15px;
  padding: 15px 0;
  border-bottom: 1px solid var(--lightPrimary);
  &:last-child {
    border-bottom: none;
  }
}

.item-img {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  background: linear-gradient(45deg, #3b82f6, #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  color: white;
  img {
    width: 80px;
    height: 80px;
  }
}

.item-details {
  flex: 1;
  .item-name {
    font-weight: 600;
    margin-bottom: 5px;
  }
  .item-meta {
    display: flex;
    justify-content: space-between;
    color: #94a3b8;
    font-size: 0.9rem;
  }
}

.price-summary {
  margin-top: 20px;
  .price-row {
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    border-bottom: 1px solid var(--border-color);
    .total {
      font-weight: 700;
      font-size: 1.2rem;
      border-bottom: none;
      padding-top: 15px;
    }
  }
}

.checkout-btn {
  width: 100%;
  padding: 18px;
  background: linear-gradient(to right, var(--lightPrimary), var(--primary));
  border: none;
  border-radius: 10px;
  color: white;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 25px;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  }
}

.secure-payment {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 15px;
  color: #94a3b8;
  font-size: 0.9rem;
}

.copyright {
  text-align: center;
  margin-top: 50px;
  padding: 20px;
  color: #94a3b8;
  font-size: 0.9rem;
}

.toast-container {
  position: fixed;
  top: 20px;
  right: 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  z-index: 1000;
  max-width: 400px;
  width: 100%;
}

@keyframes slideIn {
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
</style>
