<template>
  <div class="container" key="home">
    <!-- 轮播图/横幅 -->
    <div class="banner">
      <div class="banner-content">
        <h2>夏日特惠，全场低至5折</h2>
        <p>精选当季新品，限时优惠不容错过！</p>
        <button class="banner-btn" @click="handleClick">立即抢购</button>
      </div>
      <img
        src="https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=600"
        alt="夏日特惠"
        class="banner-image"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const handleClick = () => {
  window.scrollTo({
    top: 1733,
    left: 0,
    behavior: 'smooth',
  })
}
</script>

<style scoped lang="scss">
.banner {
  height: 300px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: var(--radius);
  margin: 40px 0;
  display: flex;
  align-items: center;
  padding: 0 50px;
  color: white;
  position: relative;
  overflow: hidden;
  .banner-content {
    max-width: 500px;
    z-index: 2;
  }
  h2 {
    font-size: 36px;
    margin-bottom: 15px;
  }
  
  p {
    margin-bottom: 25px;
    font-size: 18px;
    opacity: 0.9;
  }
}



.banner-btn {
  background: white;
  color: var(--primary);
  border: none;
  padding: 12px 30px;
  border-radius: 30px;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: var(--transition);
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
  }
}
.banner-image {
  position: absolute;
  right: 0;
  top: 0;
  height: 100%;
  opacity: 0.2;
}


</style>
