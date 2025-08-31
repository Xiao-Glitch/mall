import { defineStore } from 'pinia'
import type { Product, Category, FilterOptions, Pagination } from '../types'

export const useProductStore = defineStore('product', {
  state: () => ({
    // 商品列表
    products: [
      {
        id: 1,
        name: 'NASA 美式牛仔裤',
        originalPrice: 160,
        discount: 20,
        price: 128,
        category: 'clothing',
        image:
          'https://img.alicdn.com/imgextra/i4/2212422362818/O1CN01MTwgQ21Wgh1nPk8TN_!!0-item_pic.jpg',
        description: 'NASA STUSY美式高街宽松直筒牛仔裤2025新款春夏装男款休闲长裤子',
        stock: 50,
      },
      {
        id: 2,
        name: '高腰修身牛仔裤',
        price: 199,
        category: 'clothing',
        image:
          'https://gw.alicdn.com/bao/uploaded/i2/2217292646229/O1CN01iP1Rek1vsw90pbWIA_!!2217292646229.jpg',
        description: '李白白UFAD水洗闪电纹黑色牛仔裤男夏薄款宽松直筒裤美式垂感长裤',
        stock: 30,
      },
      {
        id: 3,
        name: '牛仔裤女宽松',
        price: 764.15,
        originalPrice: 899,
        discount: 15,
        category: 'clothing',
        image:
          'https://img.alicdn.com/imgextra/i3/3781894116/O1CN01vMIjNO1gHBHzpq1kZ_!!3781894116.jpg',
        description: 'QIUQIU STUDIO高个子加长豹纹印花阔腿牛仔裤女宽松垂感拖地长裤',
        stock: 40,
      },
      {
        id: 4,
        name: '潮流老爹鞋',
        price: 299,
        category: 'shoes',
        image:
          'https://img.alicdn.com/imgextra/i4/1982832923/O1CN012eFKms1XSmgiXKFBZ_!!1982832923.jpg_.webp',
        description: '响尾蛇机甲运动鞋2025新款夏季透气网面跑步鞋厚底增高潮流老爹鞋',
        stock: 25,
      },
      {
        id: 5,
        name: '登山护目镜',
        price: 25,
        category: 'beauty',
        image:
          'https://img.alicdn.com/imgextra/i2/2200558888065/O1CN01XHIU6F29RpHZAoxtD_!!4611686018427380865-0-item_pic.jpg_.webp',
        description: '骑行眼镜防风沙户外运动墨镜男女款防紫外线太阳镜爬山登山护目镜',
        stock: 60,
      },
      {
        id: 6,
        name: '时尚太阳镜',
        price: 359,
        originalPrice: 499,
        discount: 28,
        category: 'accessories',
        image:
          'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=500&h=500',
        description: 'UV400防护，时尚设计',
        stock: 45,
      },
      {
        id: 7,
        name: '真皮女士手提包',
        price: 899,
        category: 'accessories',
        discount: 23,
        image:
          'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=500&h=500',
        description: '头层牛皮，大容量设计',
        stock: 20,
      },
      {
        id: 8,
        name: '夏季透气阿甘鞋',
        price: 187,
        originalPrice: 220,
        discount: 15,
        category: 'shoes',
        image:
          'https://img.alicdn.com/imgextra/i3/2023351356/O1CN01xPGZRK1Lt5t2JAdQw_!!2023351356.jpg_.webp',
        description: 'MRA熊猫德训鞋男夏季透气阿甘鞋情侣厚底运动休闲板鞋百搭潮鞋子',
        stock: 35,
      },
      {
        id: 9,
        name: '美式高街',
        price: 129,
        category: 'clothing',
        image:
          'https://gw.alicdn.com/bao/uploaded/i2/2131899552/O1CN01kDk1I02KQsHpU4krx_!!2131899552.jpg',
        description: '美式高街vibe风重磅水洗黑灰vintage517质感微喇弹力修身牛仔裤男',
        stock: 28,
      },
      {
        id: 10,
        name: '轻薄羽绒服女装',
        price: 427,
        originalPrice: 610,
        discount: 30,
        category: 'clothing',
        image:
          'https://img.alicdn.com/imgextra/i3/648476316/O1CN01ubAwpm1wWmSEN6JND_!!648476316.jpg_.webp',

        description: '【骆驼小太阳】短款羽绒服女装冬季情侣加厚连帽羽绒外套面包服女',
        stock: 15,
      },
      {
        id: 11,
        name: '香氛沐浴露套装',
        price: 199,
        category: 'beauty',
        discount: 21,
        image:
          'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=500&h=500',
        description: '持久留香，滋润肌肤',
        stock: 70,
      },
      {
        id: 12,
        name: '美式复古闪电纹牛仔裤男',
        price: 169,
        category: 'clothing',
        image:
          'https://img.alicdn.com/imgextra/i1/3656765534/O1CN01FCBiNd1qkcrvYqySJ_!!3656765534.jpg_.webp',
        description: 'CoolboyBB美式复古闪电纹牛仔裤男宽松直筒阔腿拖地长裤子',
        stock: 18,
      },
      {
        id: 13,
        name: '「Pansk」黑灰闪电波纹牛仔裤',
        price: 165,
        category: 'clothing',
        image:
          'https://img.alicdn.com/imgextra/i4/2215399833680/O1CN01FQQT4X1d3UanNm7iU_!!2215399833680.png_.webp',
        description: '「Pansk」黑灰闪电波纹牛仔 必入重工猫须水洗纹直筒微喇牛仔裤',
        stock: 18,
      },
    ],

    // 商品分类
    categories: [
      {
        id: 'clothing',
        name: '服装',
        icon: 'fas fa-tshirt',
        description: '精选服装，展现优雅气质',
      },
      {
        id: 'shoes',
        name: '鞋类',
        icon: 'fas fa-shoe-prints',
        description: '舒适鞋靴，伴您行走天下',
      },
      {
        id: 'beauty',
        name: '美妆',
        icon: 'fas fa-spa',
        description: '专业护肤，焕发美丽光彩',
      },
      {
        id: 'accessories',
        name: '配饰',
        icon: 'fas fa-gem',
        description: '精致配饰，点缀时尚生活',
      },
      {
        id: 'electronics',
        name: '电子产品',
        icon: 'fas fa-mobile-alt',
        description: '智能科技，提升生活品质',
      },
    ],

    // 筛选选项
    filterOptions: {
      category: null,
      minPrice: null,
      maxPrice: null,
      sortBy: 'default',
      searchQuery: '',
    } as FilterOptions,

    // 分页信息
    pagination: {
      currentPage: 1,

      itemsPerPage: 12,
      totalItems: 0,
      totalPages: 1,
    } as Pagination,

    // 加载状态
    isLoading: false,

    // 错误信息
    error: null as string | null,
  }),

  getters: {
    // 获取过滤后的商品
    filteredProducts(state): Product[] {
      let filtered = [...state.products]

      // 应用搜索查询
      if (state.filterOptions.searchQuery) {
        const query = state.filterOptions.searchQuery.toLowerCase()
        filtered = filtered.filter(
          (product) =>
            product.name.toLowerCase().includes(query) ||
            product.description?.toLowerCase().includes(query),
        )
      }

      // 应用分类筛选
      if (state.filterOptions.category) {
        filtered = filtered.filter((product) => product.category === state.filterOptions.category)
      }

      // 应用价格范围筛选
      if (state.filterOptions.minPrice !== null) {
        filtered = filtered.filter((product) => product.price >= state.filterOptions.minPrice!)
      }

      if (state.filterOptions.maxPrice !== null) {
        filtered = filtered.filter((product) => product.price <= state.filterOptions.maxPrice!)
      }

      // 应用排序
      switch (state.filterOptions.sortBy) {
        case 'price-low':
          filtered.sort((a, b) => a.price - b.price)
          break
        case 'price-high':
          filtered.sort((a, b) => b.price - a.price)
          break
        case 'discount':
          filtered.sort((a, b) => {
            const aDiscount = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0
            const bDiscount = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0
            return bDiscount - aDiscount
          })
          break
        case 'newest':
          filtered.sort((a, b) => b.id - a.id)
          break
        default:
        // 默认排序保持不变
      }

      // 更新分页信息
      state.pagination.totalItems = filtered.length
      state.pagination.totalPages = Math.ceil(filtered.length / state.pagination.itemsPerPage)

      return filtered
    },

    // 获取当前页的商品
    paginatedProducts(state): Product[] {
      const start = (state.pagination.currentPage - 1) * state.pagination.itemsPerPage
      const end = start + state.pagination.itemsPerPage
      return this.filteredProducts.slice(start, end)
    },

    // 获取推荐商品
    featuredProducts(state): Product[] {
      return state.products.filter((p) => p.discount && p.discount > 15).slice(0, 5)
    },

    // 获取新品
    newProducts(state): Product[] {
      return [...state.products].sort((a, b) => b.id - a.id).slice(0, 5)
    },

    // 获取指定分类的商品
  },

  actions: {
    // 获取商品数据
    async fetchProducts() {
      try {
        this.isLoading = true
        this.error = null

        // 模拟 API 请求
        await new Promise((resolve) => setTimeout(resolve, 800))

        // 模拟数据

        // 获取分类
      } catch (error) {
        this.error = '获取商品数据失败，请稍后重试'
        console.error('Error fetching products:', error)
      } finally {
        this.isLoading = false
      }
    },

    // 获取分类数据

    // 设置分类筛选
    setCategory(categoryId: string | null) {
      this.filterOptions.category = categoryId
      this.pagination.currentPage = 1 // 重置到第一页
    },

    // 设置排序方式
    setSort(sortBy: FilterOptions['sortBy']) {
      this.filterOptions.sortBy = sortBy
    },

    // 设置搜索查询
    setSearchQuery(query: string) {
      this.filterOptions.searchQuery = query
      this.pagination.currentPage = 1 // 重置到第一页
    },

    // 设置价格范围
    setPriceRange(min: number | null, max: number | null) {
      this.filterOptions.minPrice = min
      this.filterOptions.maxPrice = max
      this.pagination.currentPage = 1 // 重置到第一页
    },

    // 跳转到指定页
    goToPage(page: number) {
      if (page >= 1 && page <= this.pagination.totalPages) {
        this.pagination.currentPage = page
      }
    },

    // 设置每页显示数量
    setItemsPerPage(count: number) {
      this.pagination.itemsPerPage = count
      this.pagination.currentPage = 1 // 重置到第一页
      this.pagination.totalPages = Math.ceil(this.pagination.totalItems / count)
    },

    // 根据ID获取商品详情
    getProductById(id: number | string): Product | undefined {
      return this.products.find((product) => product.id == id)
    },
  },
})
