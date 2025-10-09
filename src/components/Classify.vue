<template>
  <!-- 商品分类 -->
  <div class="page-header">
    <h1>热门分类</h1>
    <p>探索我们的精选商品分类</p>
  </div>
  <div class="container">
    <div class="categories">
      <div
        v-for="(category, index) in categories"
        :key="index"
        class="category-card"
        @click="toCategories(categories[index])"
      >
        <div class="category-icon">
          <i :class="category.icon"> </i>
        </div>
        <div class="category-name">{{ category.name }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineComponent } from 'vue'
import { useProductStore } from '../stores/products'
import { useRouter } from 'vue-router'
const { categories } = useProductStore()
const router = useRouter()
const toCategories = (items: any) => {
  // 跳转到分类页
  router.replace({
    name: 'Products',
    query: {
      id: items.id,
      name: items.name,
      description: items.description,
    },
  })
}
</script>

<style scoped lang="scss">
/* 分类展示 */
.categories {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(186px, 1fr));
  gap: 20px;
  margin: 40px 0;
}

.category-card {
  background: white;
  border-radius: var(--radius);
  padding: 25px 15px;
  text-align: center;
  box-shadow: var(--shadow);
  transition: var(--transition);
  cursor: pointer;
  &:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-hover);
  }
}


.category-icon {
  width: 70px;
  height: 70px;
  background: rgba(255, 62, 108, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 15px;
  font-size: 28px;
  color: var(--primary);
}

.category-name {
  font-weight: 600;
  font-size: 18px;
}
</style>
