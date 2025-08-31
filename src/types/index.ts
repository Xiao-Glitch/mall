export interface userInfo {
  username: string
  password: string
}

// 商品类型
interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  discount?: number
  category: string
  image: string
  description?: string
  stock: number
}

// 购物车项类型
interface CartItem extends Product {
  quantity: number
}

// 用户类型
interface User {
  id: string
  name: string
  email: string
  token: string
  avatar: string
}

// 分类类型
interface Category {
  id: string
  name: string
  icon: string
  description: string
}

// 筛选选项
interface FilterOptions {
  category: string | null
  minPrice: number | null
  maxPrice: number | null
  sortBy: 'default' | 'price-low' | 'price-high' | 'discount' | 'newest'
  searchQuery: string
}

// 分页信息
interface Pagination {
  currentPage: number
  itemsPerPage: number
  totalItems: number
  totalPages: number
}

interface Params {
  品牌: string
  材质: string
  厚薄: string
  上市年份: string
  适用季节: string
  适用人群: string
  风格: string
  图案: string
  sizes?: Array<string>
  images?: Array<string>
}

export type { Product, CartItem, User, Category, FilterOptions, Pagination, Params }
