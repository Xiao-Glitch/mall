<template>
  <div class="container">
    <div class="user-info">
      <h3>当前登录用户</h3>
      <span v-if="isLoading"> <i class="fas fa-spinner fa-spin"></i> 正在退出...</span>
      <div class="user-details">
        <div class="avatar">
          {{ currentUser?.name.charAt(0).toUpperCase() }}
        </div>
        <div class="user-text">
          <h4>{{ currentUser?.name }}</h4>
          <p>{{ currentUser?.email }}</p>
        </div>
      </div>
      <div class="suer-under">
        <button class="banner-btn" @click="router.push('/user')">用户中心</button>
        <button class="banner-btn" @click="debouncedLogout">退出登录</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useUserStore } from '../stores/userInfo'
import { ref, toRefs } from 'vue'
import router from '../router'
import { useDebounce } from '../hooks'
const userStore = useUserStore()
const { isLoading } = toRefs(userStore)
const { currentUser } = toRefs(userStore)
// console.log(currentUser.value)

function logout() {
  localStorage.removeItem('isLogin')
  isLoading.value = true
  setTimeout(() => {
    alert('退出登录成功')
    location.reload()
  }, 1000)
}
const debouncedLogout = useDebounce(logout, 600)
</script>

<style lang="scss" scoped>
.user-info {
  position: fixed;
  top: 50px;
  right: 356px;
  background: white;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 25px;
}

.user-info h3 {
  text-align: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e2e8f0;
}

.user-details {
  display: flex;
  align-items: center;
  gap: 15px;
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  font-weight: bold;
}

.user-text h4 {
  font-size: 18px;
  margin-bottom: 5px;
}

.user-text p {
  color: var(--gray);
}

.suer-under {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

button {
  background: var(--primary);
  width: 40%;
  margin-top: 15px;
  color: white;
}
</style>
