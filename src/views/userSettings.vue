<template>
  <div class="account-settings">
    <h2 class="page-title">账户设置</h2>

    <!-- 基本信息 -->
    <div class="section">
      <h3 class="section-title">个人信息</h3>
      <div class="form-item">
        <label>头像</label>
        <div class="avatar-box">
          <input type="text" v-model="user.avatar" placeholder="请输入头像链接" />
          <img :src="user.avatar" alt="头像" class="avatar-preview" />
        </div>
      </div>
      <div class="form-item">
        <label>用户名</label>
        <input type="text" v-model="user.name" placeholder="请输入用户名" />
      </div>
      <div class="form-item">
        <label>邮箱</label>
        <input type="email" v-model="user.email" placeholder="请输入邮箱" />
      </div>
      <div class="form-item">
        <label>手机号</label>
        <input type="tel" v-model="user.phone" placeholder="请输入手机号" />
      </div>
    </div>

    <!-- 修改密码 -->
    <div class="section">
      <h3 class="section-title">修改密码</h3>
      <div class="form-item">
        <label>当前密码</label>
        <input type="password" v-model="passwordForm.oldPassword" placeholder="请输入当前密码" />
      </div>
      <div class="form-item">
        <label>新密码</label>
        <input type="password" v-model="passwordForm.newPassword" placeholder="请输入新密码" />
      </div>
      <div class="form-item">
        <label>确认新密码</label>
        <input
          type="password"
          v-model="passwordForm.confirmPassword"
          placeholder="请再次输入新密码"
        />
      </div>
    </div>

    <div class="btn-group">
      <button class="save-btn" @click="saveChanges">保存修改</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const user = ref({
  id: '1',
  name: '张三',
  email: 'zhangsan@example.com',
  phone: '13800138000',
  avatar: 'https://via.placeholder.com/150',
  password: '123456',
})

const passwordForm = ref({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
})

onMounted(() => {
  const storedUser = JSON.parse(localStorage.getItem('user') || 'null')
  if (storedUser) {
    user.value = { ...user.value, ...storedUser }
  }
})

const saveChanges = () => {
  if (passwordForm.value.newPassword) {
    if (passwordForm.value.oldPassword !== user.value.password) {
      alert('当前密码错误')
      return
    }
    if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
      alert('两次输入的新密码不一致')
      return
    }
    user.value.password = passwordForm.value.newPassword
  }

  localStorage.setItem('user', JSON.stringify(user.value))
  alert('保存成功！')
}
</script>

<style lang="scss" scoped>
.account-settings {
  padding: 30px;
  max-width: 700px;
  margin: auto;
  font-family: 'Segoe UI', sans-serif;
}

.page-title {
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 25px;
  text-align: center;
  color: #333;
}

.section {
  margin-bottom: 25px;
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.section-title {
  font-size: 18px;
  margin-bottom: 15px;
  color: #42b983;
  border-left: 4px solid #42b983;
  padding-left: 8px;
}

.form-item {
  display: flex;
  align-items: center;
  margin: 15px 0;

  label {
    width: 120px;
    font-weight: 500;
    color: #555;
  }

  input {
    flex: 1;
    padding: 10px 12px;
    border: 1px solid #ddd;
    border-radius: 6px;
    outline: none;
    font-size: 14px;
    transition: all 0.2s;

    &:focus {
      border-color: #42b983;
      box-shadow: 0 0 4px rgba(66, 185, 131, 0.3);
    }
  }
}

.avatar-box {
  display: flex;
  align-items: center;
  gap: 15px;

  input {
    flex: 1;
  }
}

.avatar-preview {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid #ddd;
}

.btn-group {
  text-align: center;
  margin-top: 20px;
}

.save-btn {
  padding: 12px 30px;
  background: #42b983;
  color: #fff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 500;
  transition: background 0.3s;

  &:hover {
    background: #38926a;
  }
}
</style>
