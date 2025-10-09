import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

import Login from '@/views/Login.vue'
import Register from '@/views/Register.vue'
import Layout from '@/views/Layout.vue'
import { KeepAlive } from 'vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    // redirect: '/',
    component: Layout,
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
  },
  {
    path: '/user',
    name: 'User',
    component: () => import('@/views/UserCenter.vue'),
    children: [
      {
        path: '/user/info',
        name: 'UserInfo',
        component: () => import('@/views/userInfo.vue'),
      },
      {
        path: '/user/orders',
        name: 'UserOrder',
        component: () => import('@/views/Order.vue'),
      },
      {
        path: '/orders/:id',
        name: 'OrderDetail',
        component: () => import('@/views/orderDetail.vue'),
      },
      {
        path: '/user/settings',
        name: 'UserSettings',
        component: () => import('@/views/userSettings.vue'),
      },

      {
        path: '/user',
        redirect: '/user/info',
      },
    ],
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
  },
  {
    path: '/products',
    name: 'Products',
    component: () => import('@/views/Products.vue'),
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('@/views/Cart.vue'),
  },
  {
    path: '/cart/securities',
    name: 'Securities',
    component: () => import('@/views/Securities .vue'),
  },
  {
    path: '/items',
    name: 'Items',
    component: () => import('@/views/items.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
