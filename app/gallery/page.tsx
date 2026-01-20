"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/Navbar"
import { products } from "@/lib/products"
import Image from "next/image"

export default function GalleryPage() {
  const router = useRouter()
  const [isNavigating, setIsNavigating] = useState(false)

  const handleProductClick = (productId: string) => {
    setIsNavigating(true)
    setTimeout(() => {
      router.push(`/product/${productId}`)
    }, 150)
  }

  return (
    <main className="min-h-screen bg-black">
      <Navbar />

      <div className="pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">Gallery</h2>
          <p className="text-gray-400 text-lg mt-4">Explore our complete collection of 3D printed products</p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <button
                key={product.id}
                onClick={() => handleProductClick(product.id)}
                className="group relative overflow-hidden rounded-lg bg-gray-900/50 border border-white/10 hover:border-white/30 transition-all duration-300 aspect-square cursor-pointer"
                style={{
                  animation: `slideUp 0.5s ease-out forwards`,
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    unoptimized
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <h3 className="font-serif text-xl font-bold text-white mb-2">{product.name}</h3>
                    <p className="text-gray-300 text-sm mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-white font-bold text-lg">${product.price}</span>
                      <span className="text-white text-sm bg-white/10 px-3 py-1 rounded-full">{product.category}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
