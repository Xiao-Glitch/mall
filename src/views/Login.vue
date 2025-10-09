<template>
  <main class="auth-container">
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
    />
    <div class="auth-box">
      <div class="auth-banner">
        <div class="banner-content">
          <div class="banner-img">
            <i class="fas fa-lock"></i>
          </div>
          <h2>欢迎来到 BoutiqueMall</h2>
          <p>加入我们，享受专属优惠和个性化购物体验</p>
        </div>
      </div>

      <div class="auth-form-container">
        <div class="form-header">
          <h2>{{ activeTab === 'login' ? '欢迎回来' : '创建账号' }}</h2>
          <p>{{ activeTab === 'login' ? '登录您的账号继续购物' : '注册新账号享受专属优惠' }}</p>
        </div>

        <div class="tabs">
          <div
            class="tab"
            :class="{
              active: activeTab === 'login',
              'disabled-tab': userStore.isLoading,
            }"
            @click="!userStore.isLoading && switchTab('login')"
          >
            登录
          </div>
          <div
            class="tab"
            :class="{
              active: activeTab === 'register',
              'disabled-tab': userStore.isLoading,
            }"
            @click="!userStore.isLoading && switchTab('register')"
          >
            注册
          </div>
        </div>

        <transition name="slide-fade" mode="out-in">
          <div v-if="activeTab === 'login'">
            <form @submit.prevent="login">
              <transition name="fade">
                <div v-if="userStore.isLoading" class="loading-overlay">
                  <i class="fas fa-spinner fa-spin"></i>
                  <span>正在登录中...</span>
                </div>
              </transition>

              <transition name="fade">
                <div v-if="loginSuccess" class="success-message">
                  <i class="fas fa-check-circle"></i>
                  <span>登录成功！正在跳转...</span>
                </div>
              </transition>

              <div
                v-if="userStore.error && activeTab === 'login'"
                class="error-message banner-error"
              >
                <i class="fas fa-exclamation-circle"></i>
                {{ userStore.error }}
              </div>

              <!-- 邮箱未注册警告 -->
              <div v-if="emailNotRegistered" class="warning-message">
                <i class="fas fa-exclamation-triangle"></i>
                <span>该邮箱尚未注册，请先</span>
                <a href="#" @click.prevent="!userStore.isLoading && switchToRegister()">注册账号</a>
              </div>

              <!-- 密码错误警告 -->
              <div v-if="passwordIncorrect" class="error-message banner-error">
                <i class="fas fa-exclamation-circle"></i>
                <span>密码不正确，请重新输入</span>
              </div>

              <div class="form-group">
                <label for="login-email">电子邮箱</label>
                <input
                  type="email"
                  id="login-email"
                  class="form-control"
                  placeholder="请输入您的邮箱"
                  v-model="loginForm.email"
                  :disabled="userStore.isLoading"
                  required
                  @input="resetLoginErrors"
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
                    :disabled="userStore.isLoading"
                    required
                    @input="resetLoginErrors"
                  />
                  <i
                    :class="[
                      showLoginPassword ? 'fas fa-eye' : 'fas fa-eye-slash',
                      { 'disabled-icon': userStore.isLoading },
                    ]"
                    @click="!userStore.isLoading && (showLoginPassword = !showLoginPassword)"
                  ></i>
                </div>
                <div v-if="loginErrors.password" class="error-message">
                  <i class="fas fa-exclamation-circle"></i>
                  {{ loginErrors.password }}
                </div>
              </div>

              <div class="remember-forgot">
                <div class="remember">
                  <input
                    type="checkbox"
                    id="remember"
                    v-model="loginForm.remember"
                    :disabled="userStore.isLoading"
                  />
                  <label for="remember">记住我</label>
                </div>
                <a
                  href="#"
                  class="forgot-password"
                  :class="{ 'disabled-link': userStore.isLoading }"
                  @click.prevent="!userStore.isLoading && handleForgotPassword()"
                >
                  忘记密码？
                </a>
              </div>

              <button type="submit" class="btn btn-primary" :disabled="userStore.isLoading">
                <span v-if="userStore.isLoading">
                  <i class="fas fa-spinner fa-spin"></i> 登录中...
                </span>
                <span v-else>登录</span>
              </button>
            </form>

            <div class="social-login" :class="{ 'disabled-section': userStore.isLoading }">
              <p>或使用其他方式登录</p>
              <div class="social-icons">
                <div
                  class="social-icon facebook"
                  @click="!userStore.isLoading && socialLogin('facebook')"
                >
                  <i class="fab fa-facebook-f"></i>
                </div>
                <div
                  class="social-icon google"
                  @click="!userStore.isLoading && socialLogin('google')"
                >
                  <i class="fab fa-google"></i>
                </div>
                <div
                  class="social-icon apple"
                  @click="!userStore.isLoading && socialLogin('apple')"
                >
                  <i class="fab fa-apple"></i>
                </div>
              </div>
            </div>
          </div>

          <div v-else>
            <form @submit.prevent="register">
              <transition name="fade">
                <div v-if="userStore.isLoading" class="loading-overlay">
                  <i class="fas fa-spinner fa-spin"></i>
                  <span>正在注册中...</span>
                </div>
              </transition>

              <transition name="fade">
                <div v-if="registerSuccess" class="success-message">
                  <i class="fas fa-check-circle"></i>
                  <span>注册成功！请登录您的账号</span>
                </div>
              </transition>

              <div
                v-if="userStore.error && activeTab === 'register'"
                class="error-message banner-error"
              >
                <i class="fas fa-exclamation-circle"></i>
                {{ userStore.error }}
              </div>

              <!-- 邮箱已注册警告 -->
              <div v-if="emailAlreadyRegistered" class="warning-message">
                <i class="fas fa-exclamation-triangle"></i>
                <span>该邮箱已被注册，请</span>
                <a href="#" @click.prevent="!userStore.isLoading && switchToLogin()">直接登录</a>
              </div>

              <div class="form-group">
                <label for="register-name">姓名</label>
                <input
                  type="text"
                  id="register-name"
                  class="form-control"
                  placeholder="请输入您的姓名"
                  v-model="registerForm.name"
                  :disabled="userStore.isLoading"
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
                  :disabled="userStore.isLoading"
                  required
                  @input="resetRegisterErrors"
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
                    :disabled="userStore.isLoading"
                    required
                  />
                  <i
                    :class="[
                      showRegisterPassword ? 'fas fa-eye' : 'fas fa-eye-slash',
                      { 'disabled-icon': userStore.isLoading },
                    ]"
                    @click="!userStore.isLoading && (showRegisterPassword = !showRegisterPassword)"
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
                    :disabled="userStore.isLoading"
                    required
                  />
                  <i
                    :class="[
                      showConfirmPassword ? 'fas fa-eye' : 'fas fa-eye-slash',
                      { 'disabled-icon': userStore.isLoading },
                    ]"
                    @click="!userStore.isLoading && (showConfirmPassword = !showConfirmPassword)"
                  ></i>
                </div>
                <div v-if="registerErrors.confirmPassword" class="error-message">
                  <i class="fas fa-exclamation-circle"></i>
                  {{ registerErrors.confirmPassword }}
                </div>
              </div>

              <button type="submit" class="btn btn-primary" :disabled="userStore.isLoading">
                <span v-if="userStore.isLoading">
                  <i class="fas fa-spinner fa-spin"></i> 注册中...
                </span>
                <span v-else>注册</span>
              </button>
            </form>

            <div class="social-login" :class="{ 'disabled-section': userStore.isLoading }">
              <p>或使用其他方式注册</p>
              <div class="social-icons">
                <div
                  class="social-icon facebook"
                  @click="!userStore.isLoading && socialLogin('facebook')"
                >
                  <i class="fab fa-facebook-f"></i>
                </div>
                <div
                  class="social-icon google"
                  @click="!userStore.isLoading && socialLogin('google')"
                >
                  <i class="fab fa-google"></i>
                </div>
                <div
                  class="social-icon apple"
                  @click="!userStore.isLoading && socialLogin('apple')"
                >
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
import { useRouter } from 'vue-router'

const router = useRouter()
const userStore = useUserStore()
const activeTab = ref('login')
const showLoginPassword = ref(false)
const showRegisterPassword = ref(false)
const showConfirmPassword = ref(false)
const loginSuccess = ref(false)
const registerSuccess = ref(false)
const emailNotRegistered = ref(false)
const passwordIncorrect = ref(false)
const emailAlreadyRegistered = ref(false)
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

// 切换标签页
const switchTab = (tab: string) => {
  activeTab.value = tab
  // 清除错误信息
  userStore.error = null
  resetFormErrors()
  resetLoginErrors()
  resetRegisterErrors()
}

// 重置登录错误
const resetLoginErrors = () => {
  emailNotRegistered.value = false
  passwordIncorrect.value = false
  loginErrors.email = ''
  loginErrors.password = ''
}

// 重置注册错误
const resetRegisterErrors = () => {
  emailAlreadyRegistered.value = false
  registerErrors.email = ''
}

// 重置表单错误
const resetFormErrors = () => {
  Object.keys(loginErrors).forEach((key) => {
    loginErrors[key as keyof typeof loginErrors] = ''
  })
  Object.keys(registerErrors).forEach((key) => {
    registerErrors[key as keyof typeof registerErrors] = ''
  })
}

// 切换到注册页
const switchToRegister = () => {
  switchTab('register')
  // 将登录邮箱填充到注册表单
  if (loginForm.email) {
    registerForm.email = loginForm.email
  }
}

// 切换到登录页
const switchToLogin = () => {
  switchTab('login')
  // 将注册邮箱填充到登录表单
  if (registerForm.email) {
    loginForm.email = registerForm.email
  }
}

// 获取所有用户列表
const getAllUsers = (): { email: string; password: string }[] => {
  const users = localStorage.getItem('allUsers')
  return users ? JSON.parse(users) : []
}

// 保存用户到用户列表
const saveUser = (email: string, password: string) => {
  const users = getAllUsers()
  // 检查是否已存在
  if (!users.some((user) => user.email === email)) {
    users.push({ email, password })

    localStorage.setItem('allUsers', JSON.stringify(users))
  }
}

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
  resetLoginErrors()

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
  } else if (loginForm.password.length < 6) {
    loginErrors.password = '密码长度至少为6位'
    isValid = false
  }

  return isValid
}

// 注册表单验证
const validateRegister = () => {
  let isValid = true

  // 重置错误信息
  resetRegisterErrors()

  if (!registerForm.name) {
    registerErrors.name = '请输入您的姓名'
    isValid = false
  } else if (registerForm.name.length < 2) {
    registerErrors.name = '姓名至少需要2个字符'
    isValid = false
  }

  if (!registerForm.email) {
    registerErrors.email = '请输入邮箱地址'
    isValid = false
  } else if (!isValidEmail(registerForm.email)) {
    registerErrors.email = '请输入有效的邮箱地址'
    isValid = false
  } else if (isEmailRegistered(registerForm.email)) {
    emailAlreadyRegistered.value = true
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

// 检查邮箱是否已注册
const isEmailRegistered = (email: string): boolean => {
  const users = getAllUsers()
  return users.some((user) => user.email === email)
}

// 验证邮箱和密码是否匹配
const validateCredentials = (email: string, password: string): boolean => {
  const users = getAllUsers()
  const user = users.find((u) => u.email === email)
  return user ? user.password === password : false
}

// 登录处理
const login = async () => {
  if (!validateLogin()) return

  // 检查邮箱是否已注册
  if (!isEmailRegistered(loginForm.email)) {
    emailNotRegistered.value = true
    return
  }

  // 验证邮箱和密码是否匹配
  if (!validateCredentials(loginForm.email, loginForm.password)) {
    passwordIncorrect.value = true
    return
  }

  try {
    const success = await userStore.login(loginForm.email, loginForm.password)

    if (success) {
      loginSuccess.value = true

      // 2秒后跳转到首页
      setTimeout(() => {
        loginSuccess.value = false
        router.replace('/')
        localStorage.setItem('isLogin', 'true')
      }, 2000)
    }
  } catch (error) {
    console.error('登录失败:', error)
  }
}

// 注册处理
const register = async () => {
  if (!validateRegister()) return

  try {
    const success = await userStore.register(
      registerForm.name,
      registerForm.email,
      registerForm.password,
    )

    if (success) {
      // 保存用户凭证到本地存储
      saveUser(registerForm.email, registerForm.password)

      registerSuccess.value = true

      // 2秒后切换到登录页
      setTimeout(() => {
        registerSuccess.value = false
        switchTab('login')
      }, 2000)
    }
  } catch (error) {
    console.error('注册失败:', error)
  }
}

// 忘记密码处理
const handleForgotPassword = () => {
  if (!loginForm.email) {
    loginErrors.email = '请输入邮箱地址以重置密码'
    return
  }

  if (!isEmailRegistered(loginForm.email)) {
    emailNotRegistered.value = true
    return
  }

  // 模拟发送重置密码邮件
  userStore.isLoading = true
  setTimeout(() => {
    userStore.isLoading = false
    alert(`重置密码链接已发送至: ${loginForm.email}`)
  }, 1500)
}

// 第三方登录
const socialLogin = (provider: string) => {
  userStore.isLoading = true
  setTimeout(() => {
    userStore.isLoading = false
    alert(`${provider}登录功能待实现`)
  }, 1000)
}

// 页面加载时初始化用户
onMounted(() => {
  userStore.initializeUser()
})
</script>

<style scoped lang="scss">
.auth-container {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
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
  h2 {
    font-size: 32px;
    margin-bottom: 15px;
  }
  p {
    opacity: 0.9;
    margin-bottom: 30px;
  }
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
  i {
    font-size: 80px;
    color: white;
  }
}

.auth-form-container {
  flex: 1;
  padding: 40px;
  position: relative;
}

.form-header {
  text-align: center;
  margin-bottom: 30px;
  h2 {
    font-size: 28px;
    color: var(--dark);
    margin-bottom: 10px;
  }

  p {
    color: var(--gray);
  }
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
  .active {
    color: var(--primary);
  }
}


.tab.disabled-tab {
  opacity: 0.5;
  cursor: not-allowed;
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
  position: relative;
  label {
    display: block;
    margin-bottom: 8px;
    font-weight: 500;
    color: var(--dark);
  }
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

.form-control:disabled {
  background-color: #f8fafc;
  cursor: not-allowed;
}

.password-container {
  position: relative;
  i {
    position: absolute;
    right: 15px;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
    color: var(--gray);
    transition: var(--transition);
  }
  .disabled-icon {
    opacity: 0.5;
    cursor: not-allowed;
  }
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
  input {
    width: 18px;
    height: 18px;
    &:disabled {
      cursor: not-allowed;
    }
  }
}

.forgot-password {
  color: var(--primary);
  text-decoration: none;
  font-weight: 500;
  transition: var(--transition);
  &:hover {
    text-decoration: underline;
  }
  .disabled-link {
    opacity: 0.5;
    cursor: not-allowed;
    text-decoration: none;
    pointer-events: none;
  }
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
  position: relative;
}

.btn-primary {
  background: var(--primary);
  color: white;
  &:hover {
    background: #e02e5e;
    transform: translateY(-2px);
    box-shadow: 0 6px 15px rgba(255, 62, 108, 0.3);
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
}

.social-login {
  text-align: center;
  margin-top: 25px;
  p {
    margin-bottom: 15px;
    color: var(--gray);
    position: relative;
  }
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

.social-login.disabled-section .social-icon {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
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

  .auth-form-container {
    padding: 30px;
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

.banner-error {
  background: rgba(239, 68, 68, 0.1);
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 15px;
  border-left: 3px solid var(--error);
}

.warning-message {
  background: rgba(255, 193, 7, 0.15);
  color: #ff9800;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
  border-left: 3px solid #ff9800;
  a {
    color: var(--primary);
    text-decoration: none;
    font-weight: 500;
    margin-left: 5px;
    &:hover {
      text-decoration: underline;
    }
  }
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

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 10;
  gap: 15px;
  font-size: 18px;
  color: var(--primary);
  i {
    font-size: 36px;
    animation: spin 1s linear infinite;
  }
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
