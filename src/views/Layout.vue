<template>
  <Header></Header>
  <Banner></Banner>
  <!-- <Aside></Aside> -->

  <Classify></Classify>
  <Content></Content>
  <!-- <Products></Products> -->
  <Footer></Footer>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useCartStore } from '../stores/cartStore'
import Header from '../components/Header.vue'
import Aside from '../components/Aside.vue'
import Banner from '../components/Banner.vue'
import Classify from '../components/Classify.vue'
import Content from '../components/Content.vue'
import Footer from '../components/Footer.vue'
const status = ref(false)
const cartStore = useCartStore()
const cartCount = ref(cartStore.items.length)

watch([cartStore.items], () => {
  cartCount.value = cartStore.items.length
})

const showInfo = () => {
  status.value = !status.value
}
</script>

<style lang="scss" scoped></style>
