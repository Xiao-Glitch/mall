import { defineStore } from 'pinia'
import type { User } from '../types'

export const useUserStore = defineStore('user', {
  state: () => ({
    currentUser: null as User | null,
    isLoading: false,
    error: null as string | null,
    isAuthenticated: false,
  }),

  actions: {
    // 初始化用户状态
    initializeUser() {
      const savedUser = localStorage.getItem('user')
      if (savedUser) {
        try {
          this.currentUser = JSON.parse(savedUser)
          this.isAuthenticated = true
        } catch (error) {
          console.error('用户数据解析失败, 清除无效数据:', error)
          localStorage.removeItem('user') // 清除无效数据
          this.resetAuthState()
        }
      }
    },

    // 用户登录
    async login(email: string, password: string) {
      try {
        this.isLoading = true
        this.error = null

        // 模拟API调用
        await new Promise((resolve) => setTimeout(resolve, 800))

        // 简单验证
        if (!email || !password) throw new Error('邮箱和密码不能为空')
        if (!email.includes('@')) throw new Error('邮箱格式不正确')

        // 模拟响应数据
        // const userData: User = {
        //   id: 'user_12345',
        //   name: '张三',
        //   email: email,
        //   token: 'fake_jwt_token_12345',
        //   avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        // }

        // this.setUser(userData)
        return true
      } catch (error: any) {
        this.error = error.message || '登录失败，请检查您的邮箱和密码'
        return false
      } finally {
        this.isLoading = false
      }
    },

    // 用户注册
    async register(name: string, email: string, password: string) {
      try {
        this.isLoading = true
        this.error = null

        // 模拟API调用
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // 简单验证
        if (!name || !email || !password) throw new Error('所有字段必须填写')
        if (password.length < 6) throw new Error('密码至少需要6位')

        // 模拟响应数据
        const userData: User = {
          id: 'user_' + Math.floor(Math.random() * 10000),
          name: name,
          email: email,
          token: 'fake_jwt_token_' + Math.random().toString(36).substring(2),
          avatar: `https://randomuser.me/api/portraits/${Math.random() > 0.5 ? 'men' : 'women'}/${Math.floor(Math.random() * 100)}.jpg`,
        }

        this.setUser(userData)
        return true
      } catch (error: any) {
        this.error = error.message || '注册失败，请稍后重试'
        return false
      } finally {
        this.isLoading = false
      }
    },

    // 用户退出登录
    logout() {
      this.resetAuthState()
      localStorage.removeItem('user')
    },

    // 更新用户信息
    async updateUserInfo(userInfo: Partial<User>) {
      if (!this.currentUser) {
        this.error = '用户未登录'
        return false
      }

      try {
        this.isLoading = true
        this.error = null

        // 模拟API调用
        await new Promise((resolve) => setTimeout(resolve, 800))

        // 更新用户信息
        this.currentUser = { ...this.currentUser, ...userInfo }
        localStorage.setItem('user', JSON.stringify(this.currentUser))

        return true
      } catch (error: any) {
        this.error = error.message || '更新用户信息失败'
        return false
      } finally {
        this.isLoading = false
      }
    },

    // --- 私有辅助方法 ---
    setUser(userData: User) {
      this.currentUser = userData
      this.isAuthenticated = true
      localStorage.setItem('user', JSON.stringify(userData))
    },

    resetAuthState() {
      this.currentUser = null
      this.isAuthenticated = false
      this.error = null
    },
  },
})
