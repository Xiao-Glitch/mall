<template>
  <main class="auth-container">
    <div class="auth-box">
      <div class="auth-banner">
        <div class="banner-content">
          <div class="banner-img">
            <i class="fas fa-lock"></i>
          </div>
          <h2>欢迎来到 FashionHub</h2>
          <p>加入我们，享受专属优惠和个性化购物体验</p>
        </div>
      </div>

      <div class="auth-form-container">
        <div class="form-header">
          <h2>{{ activeTab === 'login' ? '欢迎回来' : '创建账号' }}</h2>
          <p>{{ activeTab === 'login' ? '登录您的账号继续购物' : '注册新账号享受专属优惠' }}</p>
        </div>

        <div class="tabs">
          <div class="tab" :class="{ active: activeTab === 'login' }" @click="activeTab = 'login'">
            登录
          </div>
          <div
            class="tab"
            :class="{ active: activeTab === 'register' }"
            @click="activeTab = 'register'"
          >
            注册
          </div>
        </div>

        <transition name="slide-fade" mode="out-in">
          <div v-if="activeTab === 'login'">
            <form @submit.prevent="login">
              <transition name="fade">
                <div v-if="loginSuccess" class="success-message">
                  <i class="fas fa-check-circle"></i>
                  <span>登录成功！正在跳转...</span>
                </div>
              </transition>

              <div class="form-group">
                <label for="login-email">电子邮箱</label>
                <input
                  type="email"
                  id="login-email"
                  class="form-control"
                  placeholder="请输入您的邮箱"
                  v-model="loginForm.email"
                  required
                />
                <div v-if="loginErrors.email" class="error-message">
                  <i class="fas fa-exclamation-circle"></i>
                  {{ loginErrors.email }}
                </div>
              </div>

              <div class="form-group">
                <label for="login-password">密码</label>
                <div class="password-container">
                  <input
                    :type="showLoginPassword ? 'text' : 'password'"
                    id="login-password"
                    class="form-control"
                    placeholder="请输入您的密码"
                    v-model="loginForm.password"
                    required
                  />
                  <i
                    :class="showLoginPassword ? 'fas fa-eye' : 'fas fa-eye-slash'"
                    @click="showLoginPassword = !showLoginPassword"
                  ></i>
                </div>
                <div v-if="loginErrors.password" class="error-message">
                  <i class="fas fa-exclamation-circle"></i>
                  {{ loginErrors.password }}
                </div>
              </div>

              <div class="remember-forgot">
                <div class="remember">
                  <input type="checkbox" id="remember" v-model="loginForm.remember" />
                  <label for="remember">记住我</label>
                </div>
                <a href="#" class="forgot-password">忘记密码？</a>
              </div>

              <button type="submit" class="btn btn-primary">登录</button>
            </form>

            <div class="social-login">
              <p>或使用其他方式登录</p>
              <div class="social-icons">
                <div class="social-icon facebook">
                  <i class="fab fa-facebook-f"></i>
                </div>
                <div class="social-icon google">
                  <i class="fab fa-google"></i>
                </div>
                <div class="social-icon apple">
                  <i class="fab fa-apple"></i>
                </div>
              </div>
            </div>
          </div>

          <div v-else>
            <form @submit.prevent="register">
              <transition name="fade">
                <div v-if="registerSuccess" class="success-message">
                  <i class="fas fa-check-circle"></i>
                  <span>注册成功！请登录您的账号</span>
                </div>
              </transition>

              <div class="form-group">
                <label for="register-name">姓名</label>
                <input
                  type="text"
                  id="register-name"
                  class="form-control"
                  placeholder="请输入您的姓名"
                  v-model="registerForm.name"
                  required
                />
                <div v-if="registerErrors.name" class="error-message">
                  <i class="fas fa-exclamation-circle"></i>
                  {{ registerErrors.name }}
                </div>
              </div>

              <div class="form-group">
                <label for="register-email">电子邮箱</label>
                <input
                  type="email"
                  id="register-email"
                  class="form-control"
                  placeholder="请输入您的邮箱"
                  v-model="registerForm.email"
                  required
                />
                <div v-if="registerErrors.email" class="error-message">
                  <i class="fas fa-exclamation-circle"></i>
                  {{ registerErrors.email }}
                </div>
              </div>

              <div class="form-group">
                <label for="register-password">密码</label>
                <div class="password-container">
                  <input
                    :type="showRegisterPassword ? 'text' : 'password'"
                    id="register-password"
                    class="form-control"
                    placeholder="请输入至少8位密码"
                    v-model="registerForm.password"
                    required
                  />
                  <i
                    :class="showRegisterPassword ? 'fas fa-eye' : 'fas fa-eye-slash'"
                    @click="showRegisterPassword = !showRegisterPassword"
                  ></i>
                </div>
                <div v-if="registerErrors.password" class="error-message">
                  <i class="fas fa-exclamation-circle"></i>
                  {{ registerErrors.password }}
                </div>
              </div>

              <div class="form-group">
                <label for="register-confirm">确认密码</label>
                <div class="password-container">
                  <input
                    :type="showConfirmPassword ? 'text' : 'password'"
                    id="register-confirm"
                    class="form-control"
                    placeholder="请再次输入密码"
                    v-model="registerForm.confirmPassword"
                    required
                  />
                  <i
                    :class="showConfirmPassword ? 'fas fa-eye' : 'fas fa-eye-slash'"
                    @click="showConfirmPassword = !showConfirmPassword"
                  ></i>
                </div>
                <div v-if="registerErrors.confirmPassword" class="error-message">
                  <i class="fas fa-exclamation-circle"></i>
                  {{ registerErrors.confirmPassword }}
                </div>
              </div>

              <button type="submit" class="btn btn-primary">注册</button>
            </form>

            <div class="social-login">
              <p>或使用其他方式注册</p>
              <div class="social-icons">
                <div class="social-icon facebook">
                  <i class="fab fa-facebook-f"></i>
                </div>
                <div class="social-icon google">
                  <i class="fab fa-google"></i>
                </div>
                <div class="social-icon apple">
                  <i class="fab fa-apple"></i>
                </div>
              </div>
            </div>
          </div>
        </transition>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useUserStore } from '../stores/userInfo'
const activeTab = ref('login')
const showLoginPassword = ref(false)
const showRegisterPassword = ref(false)
const showConfirmPassword = ref(false)
const loginSuccess = ref(false)
const registerSuccess = ref(false)
const currentUser = ref()
const userStore = useUserStore()
const isLogin = userStore.isLogin

// 登录表单数据
const loginForm = reactive({
  email: '',
  password: '',
  remember: false,
})

// 注册表单数据
const registerForm = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
})

// 错误信息
const loginErrors = reactive({
  email: '',
  password: '',
})

const registerErrors = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
})

// 验证邮箱格式
const isValidEmail = (email: string) => {
  const re =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
  return re.test(String(email).toLowerCase())
}

// 验证密码强度
const isStrongPassword = (password: string) => {
  return password.length >= 8
}

// 登录表单验证
const validateLogin = () => {
  let isValid = true

  // 重置错误信息
  loginErrors.email = ''
  loginErrors.password = ''

  if (!loginForm.email) {
    loginErrors.email = '请输入邮箱地址'
    isValid = false
  } else if (!isValidEmail(loginForm.email)) {
    loginErrors.email = '请输入有效的邮箱地址'
    isValid = false
  }

  if (!loginForm.password) {
    loginErrors.password = '请输入密码'
    isValid = false
  }

  return isValid
}

// 注册表单验证
const validateRegister = () => {
  let isValid = true

  // 重置错误信息
  registerErrors.name = ''
  registerErrors.email = ''
  registerErrors.password = ''
  registerErrors.confirmPassword = ''

  if (!registerForm.name) {
    registerErrors.name = '请输入您的姓名'
    isValid = false
  }

  if (!registerForm.email) {
    registerErrors.email = '请输入邮箱地址'
    isValid = false
  } else if (!isValidEmail(registerForm.email)) {
    registerErrors.email = '请输入有效的邮箱地址'
    isValid = false
  }

  if (!registerForm.password) {
    registerErrors.password = '请输入密码'
    isValid = false
  } else if (!isStrongPassword(registerForm.password)) {
    registerErrors.password = '密码长度至少为8位'
    isValid = false
  }

  if (!registerForm.confirmPassword) {
    registerErrors.confirmPassword = '请确认密码'
    isValid = false
  } else if (registerForm.password !== registerForm.confirmPassword) {
    registerErrors.confirmPassword = '两次输入的密码不一致'
    isValid = false
  }

  return isValid
}

// 登录处理
const login = () => {
  if (!validateLogin()) return

  // 模拟API调用
  setTimeout(() => {
    // 存储用户信息到localStorage
    const user = {
      name: 'Demo User',
      email: loginForm.email,
    }

    localStorage.setItem('currentUser', JSON.stringify(user))
    currentUser.value = user

    // 显示成功消息
    loginSuccess.value = true
    console.log(isLogin)
    // 重置表单
    loginForm.email = ''
    loginForm.password = ''

    // 2秒后跳转
    setTimeout(() => {
      loginSuccess.value = false
    }, 2000)
  }, 800)
}

// 注册处理
const register = () => {
  if (!validateRegister()) return

  // 模拟API调用
  setTimeout(() => {
    // 存储用户信息到localStorage
    const user = {
      name: registerForm.name,
      email: registerForm.email,
    }

    localStorage.setItem('currentUser', JSON.stringify(user))

    // 显示成功消息
    registerSuccess.value = true

    // 重置表单
    registerForm.name = ''
    registerForm.email = ''
    registerForm.password = ''
    registerForm.confirmPassword = ''

    // 2秒后切换到登录页
    setTimeout(() => {
      registerSuccess.value = false
      activeTab.value = 'login'
    }, 2000)
  }, 800)
}

// 退出登录
const logout = () => {
  localStorage.removeItem('currentUser')
  currentUser.value = null
}

// 页面加载时检查localStorage中是否有用户信息
onMounted(() => {
  const savedUser = localStorage.getItem('currentUser')
  if (savedUser) {
    currentUser.value = JSON.parse(savedUser)
  }
})
</script>

<style scoped>
.auth-container {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.auth-box {
  background: white;
  width: 100%;
  max-width: 800px;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
  display: flex;
}

.auth-banner {
  flex: 1;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: white;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.auth-banner::before {
  content: '';
  position: absolute;
  width: 300px;
  height: 300px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  top: -100px;
  right: -100px;
}

.auth-banner::after {
  content: '';
  position: absolute;
  width: 200px;
  height: 200px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 50%;
  bottom: -80px;
  left: -80px;
}

.banner-content {
  position: relative;
  z-index: 2;
}

.banner-content h2 {
  font-size: 32px;
  margin-bottom: 15px;
}

.banner-content p {
  opacity: 0.9;
  margin-bottom: 30px;
}

.banner-img {
  width: 200px;
  height: 200px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.banner-img i {
  font-size: 80px;
  color: white;
}

.auth-form-container {
  flex: 1;
  padding: 40px;
}

.form-header {
  text-align: center;
  margin-bottom: 30px;
}

.form-header h2 {
  font-size: 28px;
  color: var(--dark);
  margin-bottom: 10px;
}

.form-header p {
  color: var(--gray);
}

.tabs {
  display: flex;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 25px;
}

.tab {
  flex: 1;
  text-align: center;
  padding: 12px;
  cursor: pointer;
  transition: var(--transition);
  font-weight: 500;
  position: relative;
}

.tab.active {
  color: var(--primary);
}

.tab.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 3px;
  background-color: var(--primary);
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: var(--dark);
}

.form-control {
  width: 100%;
  padding: 14px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 16px;
  transition: var(--transition);
}

.form-control:focus {
  border-color: var(--primary);
  outline: none;
  box-shadow: 0 0 0 3px rgba(255, 62, 108, 0.2);
}

.password-container {
  position: relative;
}

.password-container i {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: var(--gray);
}

.remember-forgot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.remember {
  display: flex;
  align-items: center;
  gap: 8px;
}

.remember input {
  width: 18px;
  height: 18px;
}

.forgot-password {
  color: var(--primary);
  text-decoration: none;
  font-weight: 500;
  transition: var(--transition);
}

.forgot-password:hover {
  text-decoration: underline;
}

.btn {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
}

.btn-primary {
  background: var(--primary);
  color: white;
}

.btn-primary:hover {
  background: #e02e5e;
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(255, 62, 108, 0.3);
}

.social-login {
  text-align: center;
  margin-top: 25px;
}

.social-login p {
  margin-bottom: 15px;
  color: var(--gray);
  position: relative;
}

.social-login p::before,
.social-login p::after {
  content: '';
  position: absolute;
  top: 50%;
  width: 30%;
  height: 1px;
  background: #e2e8f0;
}

.social-login p::before {
  left: 0;
}

.social-login p::after {
  right: 0;
}

.social-icons {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.social-icon {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: white;
  cursor: pointer;
  transition: var(--transition);
}

.social-icon:hover {
  transform: translateY(-3px);
}

.facebook {
  background: #3b5998;
}

.google {
  background: #db4437;
}

.apple {
  background: #000000;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .auth-box {
    flex-direction: column;
  }

  .auth-banner {
    padding: 30px 20px;
  }

  .sidebar {
    display: none;
  }

  .main-content {
    flex-direction: column;
  }
}

/* 动画效果 */
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}

.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 表单错误提示 */
.error-message {
  color: var(--error);
  font-size: 14px;
  margin-top: 5px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.success-message {
  background: var(--success);
  color: white;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
}

/* 用户信息展示 */
.user-info {
  background: white;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 25px;
  margin-top: 30px;
}

.user-info h3 {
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
</style>
