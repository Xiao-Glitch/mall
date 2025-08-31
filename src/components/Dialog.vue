<template>
  <div class="container" key="auth" v-if="!isLogin">
    <div class="empty-state">
      <i class="fas fa-user-circle"></i>
      <h3>登录/注册</h3>
      <p>请登录或注册账号以享受完整购物体验</p>
      <button
        class="banner-btn"
        style="background: white; color: white; background-color: var(--primary); margin-left: 10px"
        @click="loginInfo"
      >
        登录/注册
      </button>
    </div>
  </div>
  <div v-else>
    <User></User>
  </div>
</template>

<script setup lang="ts">
import User from '../components/User.vue'
import router from '../router'
const isLogin = localStorage.getItem('isLogin')

function loginInfo() {
  setTimeout(() => {
    router.push('/login')
  }, 800)
}
</script>

<style lang="scss" scoped></style>
