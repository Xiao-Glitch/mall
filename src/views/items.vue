<template>
  <div class="product-page">
    <div class="goback">
      <button @click="$router.go(-1)">返回</button>
    </div>
    <div class="product-container">
      <!-- 左边大图区 -->
      <div class="gallery">
        <!-- 主图 -->
        <div
          class="main-image"
          ref="mainImg"
          @mousemove="handleMouseMove"
          @mouseenter="zoomVisible = true"
          @mouseleave="zoomVisible = false"
        >
          <img :src="images[currentIndex]" alt="商品主图" />
          <!-- 左右切换按钮 -->
          <button class="arrow left" @click="prevImage">‹</button>
          <button class="arrow right" @click="nextImage">›</button>
          <!-- 放大镜区域 -->
        </div>

        <!-- 缩略图列表 -->
        <div class="thumb-list">
          <button class="thumb-scroll-btn prev" @click="scrollThumbs(-1)">‹</button>
          <div class="thumb-container">
            <div
              v-for="(thumb, idx) in visibleThumbs"
              :key="idx"
              class="thumb-item"
              :class="{ active: currentIndex === idx + startIndex }"
              @click="setCurrentIndex(idx + startIndex)"
            >
              <img :src="thumb" alt="缩略图" />
            </div>
          </div>
          <button class="thumb-scroll-btn next" @click="scrollThumbs(1)">›</button>
        </div>
      </div>

      <!-- 右边商品信息 -->
      <div class="product-info">
        <h1 class="title">{{ query.description }}</h1>

        <!-- 价格栏 -->
        <div class="price-section">
          <div class="price-row">
            <span class="price-label">价格</span>
            <span class="price">¥{{ query.price }}</span>
            <span v-if="query.originalPrice" class="old-price">¥{{ query.originalPrice }}</span>
            <span v-if="query.discount" class="discount">降价{{ query.discount }}%</span>
          </div>
          <!-- <div class="coupon-bar">
            <span class="coupon-text">满88减10元优惠券</span>
            <button class="coupon-btn" @click="getCoupon">立即领券</button>
          </div> -->
        </div>

        <!-- 尺码选择 -->
        <div class="size-section">
          <div class="section-title">
            <span class="required">*</span>
            <span>尺码</span>
          </div>
          <div class="sizes">
            <div
              v-for="(size, idx) in sizes"
              :key="idx"
              :class="['size-item', { active: selectedSize === size }]"
              @click="selectedSize = size"
            >
              {{ size }}
            </div>
          </div>
        </div>

        <!-- 发货信息 -->
        <div class="delivery-info">
          <span>发货地：杭州</span>
          <span>快递：免运费</span>
          <span>销量：{{ soldCount }}件</span>
        </div>

        <!-- 服务保障 -->
        <div class="service-info">
          <div class="service-item">
            <i class="fas fa-shield-alt"></i>
            <span>7天无理由退换</span>
          </div>
          <div class="service-item">
            <i class="fas fa-bolt"></i>
            <span>极速退款</span>
          </div>
          <div class="service-item">
            <i class="fas fa-heart"></i>
            <span>公益宝贝</span>
          </div>
        </div>

        <!-- 库存 -->
        <div class="stock">
          <i class="fas fa-check-circle"></i>
          <span>库存：{{ stockText }}</span>
        </div>

        <!-- 操作按钮 -->
        <div class="action-buttons">
          <button class="buy-btn" @click="buyNow">立即购买</button>
          <button class="cart-btn" @click="addToCart">加入购物车</button>
        </div>
      </div>
    </div>

    <!-- 底部商品参数 -->
    <div class="product-params">
      <h2 class="params-title">商品参数</h2>
      <table class="params-table">
        <tr v-for="(value, key) in param()" :key="key">
          <td class="param-key">{{ key }}</td>
          <td class="param-value">{{ value }}</td>
        </tr>
      </table>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { Params, Product } from '../types'
import { ref, computed, onMounted, toRefs, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useDetailsStore } from '../stores/details'
import { useCartStore } from '../stores/cartStore'
import { useProductStore } from '../stores/products'
import router from '../router'
// import router from '@/router'
const isLogin = localStorage.getItem('isLogin')
const route = useRoute()
const query = route.query
const detailsStore = useDetailsStore()
const cartStore = useCartStore()
const productStore = useProductStore()
const params = toRefs(detailsStore.getParams(query.id as string) as Params)
console.log(detailsStore.getParams(query.id as string))
// console.log(query)
// console.log(param)
const images: Array<string> = (params.images?.value as Array<string>) || []

const soldCount = ref('1W+')
const sizes = params.sizes?.value || []
const stockText = ref('库存充足')
const param = () => {
  delete params.sizes
  delete params.images
  return params
}

const product = productStore.getProductById(query.id as string)
// console.log(product)

const buyNow = () => {
  if (product) {
    cartStore.setBuyNow(product, 1)
    setTimeout(()=> {
      router.replace('/cart/securities')
    }, 800)
    console.log(product)
  } else {
    console.error('商品未找到')
  }
}

const addToCart = () => {
  if (isLogin) {
    if (product) {
      cartStore.addToCart(product)
      alert('加入购物车成功！')
    } else {
      console.error('商品未找到，无法添加到购物车')
    }
  } else {
    alert('请先登录！')
  }
}
// const params = toRefs(detailsStore.getParams(query.id as string))

const currentIndex = ref(0)
const zoomVisible = ref(false)
const lensX = ref(0)
const lensY = ref(0)
const lensSize = ref(120)
const zoomScale = ref(2.5)
const mainImg = ref<HTMLDivElement | null>(null)
const selectedSize = ref('')
// watch(selectedSize, () => {
//   console.log(selectedSize)
// })

const maxThumbs = ref(5)
const startIndex = ref(0)

const visibleThumbs = computed(() => {
  return images.slice(startIndex.value, startIndex.value + maxThumbs.value)
})

const scrollThumbs = (dir: number) => {
  const newIndex = startIndex.value + dir
  if (newIndex >= 0 && newIndex <= images.length - maxThumbs.value) {
    startIndex.value = newIndex
  }
}

const setCurrentIndex = (idx: number) => {
  currentIndex.value = idx
}

const prevImage = () => {
  currentIndex.value = (currentIndex.value - 1 + images.length) % images.length
}

const nextImage = () => {
  currentIndex.value = (currentIndex.value + 1) % images.length
}

const handleMouseMove = (e: MouseEvent) => {
  if (!mainImg.value) return
  const rect = mainImg.value.getBoundingClientRect()
  let x = e.clientX - rect.left - lensSize.value / 2
  let y = e.clientY - rect.top - lensSize.value / 2

  x = Math.max(0, Math.min(x, rect.width - lensSize.value))
  y = Math.max(0, Math.min(y, rect.height - lensSize.value))

  lensX.value = x
  lensY.value = y
}

onMounted(() => {
  // 初始化选择第一个尺码
  if (sizes.length > 0) {
    selectedSize.value = sizes[0]
  }
})
</script>

<style lang="scss" scoped>
.product-page {
  width: 1200px;
  margin: 20px auto;
  padding: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  .goback {
    margin-bottom: 10px;
    button {
      background: linear-gradient(to right, var(--lightPrimary), var(--primary));
      color: white;
      border: none;
      padding: 5px 10px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
      font-weight: bold;
      transition: all 0.2s;

      &:hover {
        opacity: 0.9;
        transform: translateY(-2px);
      }
    }
  }
}

/* 商品主体区域 */
.product-container {
  display: flex;
  gap: 30px;
}

/* 左边大图区 */
.gallery {
  width: 450px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.main-image {
  position: relative;
  width: 450px;
  height: 450px;
  border: 1px solid #eee;
  overflow: hidden;
  margin-bottom: 15px;
  cursor: move;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.3);
  color: #fff;
  border: none;
  font-size: 24px;
  width: 36px;
  height: 60px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: background 0.3s;

  &:hover {
    background: rgba(0, 0, 0, 0.5);
  }

  &.left {
    left: 0;
    border-radius: 0 4px 4px 0;
  }

  &.right {
    right: 0;
    border-radius: 4px 0 0 4px;
  }
}

.zoom-lens {
  position: absolute;
  border: 1px solid #aaa;
  background-color: rgba(255, 255, 255, 0.3);
  pointer-events: none;
  z-index: 5;
}

.zoom-box {
  position: absolute;
  top: 0;
  left: 100%;
  margin-left: 16px;
  width: 450px;
  height: 450px;
  overflow: hidden;
  border: 1px solid #ddd;
  background: white;
  z-index: 100;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
}

.thumb-list {
  display: flex;
  align-items: center;
  width: 100%;
  position: relative;
}

.thumb-scroll-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.2);
  color: white;
  border: none;
  width: 24px;
  height: 40px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  transition: background 0.3s;

  &:hover {
    background: rgba(0, 0, 0, 0.4);
  }

  &.prev {
    left: 0;
    border-radius: 0 4px 4px 0;
  }

  &.next {
    right: 0;
    border-radius: 4px 0 0 4px;
  }
}

.thumb-container {
  display: flex;
  overflow: hidden;
  width: 100%;
  padding: 0 30px;
}

.thumb-item {
  flex: 0 0 auto;
  margin: 0 5px;
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.2s ease;

  img {
    width: 60px;
    height: 60px;
    object-fit: cover;
    display: block;
  }

  &.active {
    border-color: var(--primary);
  }
}

/* 右边商品信息 */
.product-info {
  flex: 1;
}

.title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 15px;
  line-height: 1.5;
  color: #333;
}

.price-section {
  background: #fff8f6;
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 20px;
}

.price-row {
  display: flex;
  align-items: baseline;
  margin-bottom: 8px;
}

.price-label {
  font-size: 14px;
  color: #666;
  margin-right: 10px;
}

.price {
  color: var(--primary);
  font-size: 26px;
  font-weight: bold;
}

.old-price {
  text-decoration: line-through;
  color: #999;
  font-size: 14px;
  margin: 0 10px;
}

.discount {
  background: var(--primary);
  color: white;
  padding: 2px 8px;
  border-radius: 2px;
  font-size: 12px;
}

.sold {
  color: #666;
  font-size: 14px;
}

.coupon-bar {
  display: flex;
  align-items: center;
  background: #fff3e8;
  border-radius: 4px;
  padding: 10px;
  margin-top: 15px;
}

.coupon-text {
  font-size: 14px;
  color: var(--primary);
  flex: 1;
}

.coupon-btn {
  background: linear-gradient(to right, var(--lightPrimary), var(--primary));
  color: white;
  border: none;
  padding: 6px 15px;
  border-radius: 3px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;

  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
  }
}

.size-section {
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.section-title {
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
  display: flex;

  .required {
    color: var(--primary);
    margin-right: 5px;
  }
}

.sizes {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.size-item {
  border: 1px solid #ddd;
  padding: 8px 15px;
  cursor: pointer;
  border-radius: 3px;
  font-size: 14px;
  min-width: 50px;
  text-align: center;
  transition: all 0.2s;

  &:hover {
    border-color: var(--lightPrimary);
  }

  &.active {
    border-color: var(--primary);
    color: var(--primary);
    background: #fff8f6;
    font-weight: 500;
  }
}

.delivery-info {
  display: flex;
  gap: 30px;
  margin-bottom: 15px;
  font-size: 14px;
  color: #666;
}

.service-info {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.service-item {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: #666;

  i {
    color: var(--primary);
    margin-right: 5px;
  }
}

.stock {
  padding: 10px;
  background: #f8f8f8;
  border-radius: 4px;
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
}

.action-buttons {
  display: flex;
  gap: 15px;
  margin-top: 25px;
}

.buy-btn {
  background: linear-gradient(to right, var(--lightPrimary), var(--primary));
  color: white;
  border: none;
  padding: 12px 35px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  transition: all 0.2s;

  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
  }
}

.cart-btn {
  background: #fff;
  color: var(--primary);
  border: 1px solid var(--primary);
  padding: 12px 35px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  transition: all 0.2s;

  &:hover {
    background: #fff8f6;
  }
}

.favorite-btn {
  background: #fff;
  color: #666;
  border: 1px solid #ddd;
  padding: 0 15px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: var(--primary);
    border-color: var(--primary);
  }
}

/* 底部商品参数 */
.product-params {
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.params-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 2px solid var(--primary);
  display: inline-block;
}

.params-table {
  width: 100%;
  border-collapse: collapse;

  tr:nth-child(even) {
    background-color: #f9f9f9;
  }

  td {
    padding: 12px 15px;
    border-bottom: 1px solid #eee;
    font-size: 14px;
  }
}

.param-key {
  width: 150px;
  color: #666;
}

.param-value {
  color: #333;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}

.product-card {
  background: white;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
}

.product-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.product-info-small {
  padding: 12px;
}

.product-title {
  font-size: 14px;
  height: 40px;
  overflow: hidden;
  margin-bottom: 8px;
}

.product-price {
  color: var(--primary);
  font-weight: bold;
  font-size: 16px;
}

.product-sold {
  color: #999;
  font-size: 12px;
}
</style>
