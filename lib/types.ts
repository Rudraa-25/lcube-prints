export interface ProductMaterial {
  id: string
  name: string
  color: string
  price: number
  description: string
}

export interface ProductReview {
  id: string
  author: string
  rating: number
  comment: string
  date: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  specs: {
    dimensions: string
    weight: string
    resolution: string
    printTime: string
  }
  materials: ProductMaterial[]
  reviews: ProductReview[]
  modelUrl?: string // 3D model file
}

export interface CartItem {
  productId: string
  quantity: number
  selectedMaterial: string
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  customerInfo: {
    name: string
    email: string
    address: string
  }
  status: "pending" | "processing" | "shipped" | "delivered"
  createdAt: string
}
