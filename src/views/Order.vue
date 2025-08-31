<template>
  <div class="order-list">
    <h2>我的订单</h2>

    <!-- 筛选按钮 -->
    <div class="orders-filter">
      <button :class="{ active: currentFilter === 'all' }" @click="filterOrders('all')">
        全部订单
      </button>
      <button :class="{ active: currentFilter === '待付款' }" @click="filterOrders('待付款')">
        待付款
      </button>
      <button :class="{ active: currentFilter === '待发货' }" @click="filterOrders('待发货')">
        待发货
      </button>
      <button :class="{ active: currentFilter === '已完成' }" @click="filterOrders('已完成')">
        已完成
      </button>
    </div>

    <!-- 订单卡片 -->
    <div class="orders-container">
      <div v-if="filteredOrders.length === 0">暂无订单</div>
      <div v-for="order in filteredOrders" :key="order.id" class="order-card">
        <p>订单号: {{ order.id }}</p>
        <p>订单金额: ¥{{ order.total }}</p>
        <p>订单状态: {{ order.status }}</p>
        <p>下单时间: {{ order.createdAt }}</p>
        <div class="order-button">
          <button @click="viewOrderDetails(order)">查看详情</button>
          <button @click="deleteOrder(order)">删除订单</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
interface Order {
  id: number
  items: any[]
  user: {
    name: string
    phone: string
    address: string
  }
  payment: string
  total: number
  status: string
  createdAt: string
}
const router = useRouter()
const orders = ref<Order[]>([])
const currentFilter = ref<string>('all')

// 组件挂载时，从 localStorage 加载订单
onMounted(() => {
  const storedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
  // 如果没有 status，默认给 "待发货"
  orders.value = storedOrders.map((o) => ({
    ...o,
    status: o.status || '待发货',
  }))
})

const filteredOrders = computed(() => {
  if (currentFilter.value === 'all') return orders.value
  return orders.value.filter((order) => order.status === currentFilter.value)
})

const filterOrders = (filter: string) => {
  currentFilter.value = filter
}

const viewOrderDetails = (order: Order) => {
  // 这里只是示例，你可以跳转到 /orders/:id 页面
  router.push(`/orders/${order.id}`)
}
const deleteOrder = (order: Order) => {
  // console.log(order.id)
  const index = orders.value.findIndex((o) => o.id === order.id)
  if (index !== -1) {
    orders.value.splice(index, 1)
    localStorage.setItem('orders', JSON.stringify(orders.value))
  }
}
</script>

<style lang="scss" scoped>
.order-list {
  padding: 20px;
}

.orders-filter {
  display: flex;
  gap: 10px;
  margin: 15px 0;
}

.order-button {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

button {
  padding: 8px 15px;
  background-color: #f0f0f0;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;

  &.active,
  &:hover {
    background-color: #42b983;
    color: white;
  }
}

.orders-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.order-card {
  padding: 15px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
}
</style>
