<template>
  <div class="user-info">
    <h2>个人信息</h2>
    <div class="user-profile" v-if="!isEditing">
      <img :src="user.avatar" alt="用户头像" class="avatar" />
      <div class="user-details">
        <p>用户名: {{ user.name }}</p>
        <p>邮箱: {{ user.email }}</p>
        <p>电话: {{ user.phone }}</p>
        <button class="edit-btn" @click="isEditing = true">编辑资料</button>
      </div>
    </div>

    <!-- 编辑表单 -->
    <div class="edit-form" v-else>
      <div class="form-item">
        <label>用户名:</label>
        <input v-model="editableUser.name" type="text" />
      </div>
      <div class="form-item">
        <label>邮箱:</label>
        <input v-model="editableUser.email" type="email" />
      </div>
      <div class="form-item">
        <label>电话:</label>
        <input v-model="editableUser.phone" type="text" />
      </div>
      <div class="form-item">
        <label>修改头像:</label>
        <input v-model="editableUser.avatar" type="text" />
      </div>
      <div class="form-actions">
        <button class="save-btn" @click="saveProfile">保存</button>
        <button class="cancel-btn" @click="cancelEdit">取消</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

export interface User {
  id: string
  name: string
  email: string
  phone: string
  avatar: string
}

// 从本地存储取用户数据
const user = ref<User>(
  localStorage.getItem('user')
    ? JSON.parse(localStorage.getItem('user') as string)
    : {
        id: '1',
        name: '张三',
        email: 'zhangsan@example.com',
        phone: '13800138000',
        avatar: 'https://via.placeholder.com/150',
      },
)

const isEditing = ref(false)
const editableUser = ref<User>({ ...user.value })

const saveProfile = () => {
  user.value = { ...editableUser.value }
  localStorage.setItem('user', JSON.stringify(user.value))
  isEditing.value = false
}

const cancelEdit = () => {
  editableUser.value = { ...user.value }
  isEditing.value = false
}
</script>

<style lang="scss" scoped>
.user-info {
  padding: 20px;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 15px;
}

.avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
}

.user-details {
  flex: 1;
}

.edit-btn,
.save-btn,
.cancel-btn {
  margin-top: 15px;
  padding: 8px 15px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: 0.3s;
}

.edit-btn {
  background-color: #42b983;
  color: white;
  &:hover {
    background-color: #38926a;
  }
}

.save-btn {
  background-color: #42b983;
  color: white;
  margin-right: 10px;
  &:hover {
    background-color: #38926a;
  }
}

.cancel-btn {
  background-color: #ccc;
  color: black;
  &:hover {
    background-color: #999;
  }
}

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 15px;
}

.form-item {
  display: flex;
  align-items: center;
  gap: 10px;

  label {
    width: 80px;
  }

  input {
    flex: 1;
    padding: 6px 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
  }
}
</style>
