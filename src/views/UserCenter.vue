<template>
  <div class="user-center">
    <!-- 添加欢迎信息和个人头像 -->
    <div class="user-header">
      <div class="welcome-box">
        <button class="add-to-cart" @click="$router.replace('/')">返回首页</button>
      </div>
    </div>

    <!-- 优化导航样式，增加图标 -->
    <div class="user-navigation">
      <router-link to="/user/info" class="nav-item">
        <i class="icon icon-user"></i>
        <span>个人信息</span>
      </router-link>
      <router-link to="/user/orders" class="nav-item">
        <i class="icon icon-orders"></i>
        <span>我的订单</span>
      </router-link>
      <router-link to="/user/settings" class="nav-item">
        <i class="icon icon-settings"></i>
        <span>账户设置</span>
      </router-link>
      <div class="nav-indicator"></div>
    </div>

    <!-- 内容区域增加卡片设计 -->
    <div class="user-content">
      <router-view />
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
.user-center {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.user-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding: 20px;
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  border-radius: 12px;
  color: white;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  .add-to-cart {
    flex: 1;
    background: var(--primary);
    color: white;
    border: none;
    padding: 10px;
    border-radius: var(--radius-sm);
    cursor: pointer;
    transition: var(--transition);
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    :hover {
      background: var(--lightPrimary);
    }
    .avatar {
      img {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        border: 3px solid rgba(255, 255, 255, 0.3);
        object-fit: cover;
      }
    }
  }
}

.user-navigation {
  display: flex;
  position: relative;
  background-color: #fff;
  border-radius: 12px;
  margin-bottom: 30px;
  padding: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);

  .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    color: #5a6c7e;
    font-weight: 500;
    padding: 15px 30px;
    border-radius: 8px;
    transition: all 0.3s ease;
    z-index: 1;
    position: relative;
    flex: 1;
    min-width: 120px;

    .icon {
      font-size: 1.5rem;
      margin-bottom: 8px;
      transition: transform 0.3s;
    }

    &:hover {
      color: #3498db;
      background-color: #f8f9ff;

      .icon {
        transform: translateY(-3px);
      }
    }

    &.router-link-active {
      color: #2575fc;
      font-weight: 600;
    }
  }

  .nav-indicator {
    position: absolute;
    height: calc(100% - 20px);
    background-color: #eef5ff;
    border-radius: 8px;
    transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    box-shadow: 0 2px 8px rgba(37, 117, 252, 0.2);
  }
}

.user-content {
  background-color: white;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 5px 25px rgba(0, 0, 0, 0.06);
  border: 1px solid #f0f3f8;
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
  }
}

/* 图标样式 */
.icon {
  display: inline-block;
  background-size: contain;
  background-repeat: no-repeat;
  width: 24px;
  height: 24px;
}

.icon-user {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%235a6c7e' d='M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4.42 0-8 3.58-8 8h16c0-4.42-3.58-8-8-8z'/%3E%3C/svg%3E");
}

.icon-orders {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%235a6c7e' d='M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11zm-9-1l-4-4 1.41-1.41L9 16.17l4.59-4.59L15 13l-6 6z'/%3E%3C/svg%3E");
}

.icon-settings {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%235a6c7e' d='M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.06-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.42-.48-.42h-3.84c-.24 0-.44.18-.48.42l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.3-.07.61-.07.94s.02.64.06.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.42.48.42h3.84c.24 0 .44-.18.48-.42l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z'/%3E%3C/svg%3E");
}

/* 响应式设计 */
@media (max-width: 768px) {
  .user-header {
    flex-direction: column;
    text-align: center;
    padding: 25px 20px;

    .avatar {
      margin-top: 15px;
    }
  }

  .user-navigation {
    overflow-x: auto;
    padding: 8px;

    .nav-item {
      padding: 12px 20px;
      min-width: 100px;
    }
  }

  .user-content {
    padding: 20px 15px;
  }
}
</style>
