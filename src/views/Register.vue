<template>
  <div class="register-container">
    <h2>注册</h2>
    <form @submit.prevent="handleRegister">
      <div class="form-group">
        <label for="username">用户名</label>
        <input type="text" id="username" v-model="username" required />
      </div>
      <div class="form-group">
        <label for="password">密码</label>
        <input type="password" id="password" v-model="password" required />
      </div>
      <div class="form-group">
        <label for="confirmPassword">确认密码</label>
        <input type="password" id="confirmPassword" v-model="confirmPassword" required />
      </div>
      <button type="submit">注册</button>
      <p>已有账号？<router-link to="/login">立即登录</router-link></p>
    </form>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../store'
const username = ref('')
const password = ref('')
const confirmPassword = ref('')
const router = useRouter()
const handleRegister = () => {
  // 简单的确认密码验证
  if (password.value !== confirmPassword.value) {
    alert('两次输入的密码不一致')
    return
  }
  const user = { username: username.value, password: password.value }
  store.Register(user)
  // 注册成功后跳转到登录页面，或者直接登录跳转到首页
  // 这里我们选择注册后直接登录，然后跳转到首页
  router.push('/')
}
</script>
<style lang="scss" scoped>
.register-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 5px;
  .form-group {
    margin-bottom: 15px;
    label {
      display: block;
      margin-bottom: 5px;
    }
    input {
      width: 100%;
      padding: 8px;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
  }
  button {
    width: 100%;
    padding: 10px;
    background-color: #28a745;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    &:hover {
      background-color: #218838;
    }
  }
  p {
    text-align: center;
    margin-top: 15px;
  }
}
</style>
