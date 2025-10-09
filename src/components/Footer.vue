<template>
  <div class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <h3>关于我们</h3>
          <ul class="footer-links">
            <li><a href="#">品牌故事</a></li>
            <li><a href="#">联系我们</a></li>
            <li><a href="#">加入我们</a></li>
            <li><a href="#">隐私政策</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>客户服务</h3>
          <ul class="footer-links">
            <li><a href="#">购物指南</a></li>
            <li><a href="#">支付方式</a></li>
            <li><a href="#">配送说明</a></li>
            <li><a href="#">退换政策</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>关注我们</h3>
          <ul class="footer-links">
            <li><a href="#">微信公众号</a></li>
            <li><a href="#">微博</a></li>
            <li><a href="#">抖音</a></li>
            <li><a href="#">小红书</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h3>联系我们</h3>
          <ul class="footer-links">
            <li><i class="fas fa-phone"></i> 400-123-4567</li>
            <li><i class="fas fa-envelope"></i> service@fashionhub.com</li>
            <li><i class="fas fa-map-marker-alt"></i> 上海市浦东新区张江高科技园区</li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© 2023 FashionHub 时尚商城 版权所有</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
/* 页脚 */
.footer {
  background: var(--dark);
  color: white;
  padding: 60px 0 30px;
  margin-top: 60px;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
  margin-bottom: 40px;
}

.footer-col {
  h3 {
    font-size: 20px;
    margin-bottom: 20px;
    position: relative;
    padding-bottom: 10px;
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 40px;
      height: 2px;
      background: var(--primary);
    }
  }
}


.footer-links {
  list-style: none;
  li {
    margin-bottom: 12px;
  }
  a {
    color: var(--gray);
    text-decoration: none;
    transition: var(--transition);
    display: block;
    &:hover {
      color: white;
      transform: translateX(5px);
    }
  }
}

.footer-bottom {
  text-align: center;
  padding-top: 30px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--gray);
  font-size: 14px;
}
</style>
