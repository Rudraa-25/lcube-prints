"use client"

import { useRouter } from "next/navigation"
import Navbar from "@/components/Navbar"
import InfiniteGallery from "@/components/InfiniteGallery"
import { products } from "@/lib/products"

export default function Home() {
  const router = useRouter()

  const productImages = products.map((product) => ({
    src: product.image || "/placeholder.svg",
    alt: product.name,
    productId: product.id,
  }))

  const handleImageClick = (productId: string) => {
    router.push(`/product/${productId}`)
  }

  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <InfiniteGallery images={productImages} onImageClick={handleImageClick} className="w-full h-screen" />
    </main>
  )
}
