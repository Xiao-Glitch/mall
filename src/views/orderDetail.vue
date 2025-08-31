<template>
  <div class="order-detail" v-if="order">
    <h2>订单详情</h2>

    <div class="order-info">
      <p><strong>订单号:</strong> {{ order.id }}</p>
      <p><strong>下单时间:</strong> {{ order.createdAt }}</p>
      <p><strong>订单状态:</strong> {{ order.status }}</p>
      <p><strong>支付方式:</strong> {{ order.payment }}</p>
      <p><strong>总金额:</strong> ¥{{ order.total }}</p>
    </div>

    <div class="user-info">
      <h3>收货人信息</h3>
      <p><strong>姓名:</strong> {{ order.user.name }}</p>
      <p><strong>电话:</strong> {{ order.user.phone }}</p>
      <p><strong>地址:</strong> {{ order.user.address }}</p>
    </div>

    <div class="items-info">
      <h3>商品清单</h3>
      <div v-for="item in order.items" :key="item.id" class="item-card">
        <img :src="item.image" alt="商品图片" class="item-img" />
        <div class="item-detail">
          <p>{{ item.name }}</p>
          <p>数量: {{ item.quantity }}</p>
          <p>价格: ¥{{ item.price }}</p>
        </div>
      </div>
    </div>

    <button @click="goBack">返回订单列表</button>
  </div>

  <div v-else>
    <p>订单不存在</p>
    <button @click="goBack">返回</button>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export default defineComponent({
  name: 'OrderDetail',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const order = ref<any>(null)

    onMounted(() => {
      const orderId = route.params.id
      const storedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
      order.value = storedOrders.find((o: any) => o.id.toString() === orderId)
    })

    const goBack = () => {
      router.replace('/user/orders')
    }

    return { order, goBack }
  },
})
</script>

<style lang="scss" scoped>
.order-detail {
  padding: 20px;
}

.order-info,
.user-info,
.items-info {
  margin-bottom: 20px;
  background: #fff;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.item-card {
  display: flex;
  align-items: center;
  margin-top: 10px;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
}

.item-img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  margin-right: 15px;
  border-radius: 6px;
}

.item-detail p {
  margin: 4px 0;
}

button {
  padding: 8px 15px;
  background-color: #42b983;
  border: none;
  border-radius: 4px;
  color: #fff;
  cursor: pointer;

  &:hover {
    background-color: #38926a;
  }
}
</style>
