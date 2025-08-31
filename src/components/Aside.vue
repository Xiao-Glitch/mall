<template>
  <div class="container main-content">
    <!-- 侧边栏 -->
    <aside class="sidebar">
      <h3>商品分类</h3>
      <ul class="categories">
        <li class="active">
          <i class="fas fa-tshirt"></i>
          <span>服装</span>
        </li>
        <li>
          <i class="fas fa-shoe-prints"></i>
          <span>鞋类</span>
        </li>
        <li>
          <i class="fas fa-luggage-cart"></i>
          <span>箱包</span>
        </li>
        <li>
          <i class="fas fa-gem"></i>
          <span>珠宝首饰</span>
        </li>
        <li>
          <i class="fas fa-mobile-alt"></i>
          <span>电子产品</span>
        </li>
        <li>
          <i class="fas fa-home"></i>
          <span>家居生活</span>
        </li>
        <li>
          <i class="fas fa-heartbeat"></i>
          <span>美妆护肤</span>
        </li>
        <li>
          <i class="fas fa-child"></i>
          <span>母婴玩具</span>
        </li>
      </ul>
    </aside>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.sidebar {
  width: 250px;
  background: white;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 25px 15px;
  margin-right: 30px;
  height: fit-content;
}

.sidebar h3 {
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e2e8f0;
  color: var(--dark);
}

.categories {
  list-style: none;
}

.categories li {
  margin-bottom: 15px;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: var(--transition);
  display: flex;
  align-items: center;
  gap: 10px;
}

.categories li:hover,
.categories li.active {
  background-color: rgba(255, 62, 108, 0.1);
  color: var(--primary);
}

.categories li i {
  font-size: 18px;
}
</style>
