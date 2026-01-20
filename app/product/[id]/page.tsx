"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { products } from "@/lib/products"
import CartIcon from "@/components/CartIcon"

interface Props {
  params: {
    id: string
  }
}

export default function ProductPage({ params }: Props) {
  const router = useRouter()
  const product = products.find((p) => p.id === params.id)
  const [quantity, setQuantity] = useState(1)
  const [selectedMaterial, setSelectedMaterial] = useState(product?.materials[0]?.id || "")
  const [showNotification, setShowNotification] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <h1 className="font-serif text-2xl font-bold text-white mb-4">Product Not Found</h1>
          <Link href="/" className="text-gray-300 hover:text-white transition-colors">
            Back to Gallery
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    const existingItem = cart.find(
      (item: any) => item.productId === product.id && item.selectedMaterial === selectedMaterial,
    )

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.push({ productId: product.id, quantity, selectedMaterial })
    }

    localStorage.setItem("cart", JSON.stringify(cart))
    window.dispatchEvent(new Event("cartUpdated"))
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 2000)
  }

  const totalPrice = (product.price + (product.materials.find((m) => m.id === selectedMaterial)?.price || 0)) * quantity

  return (
    <main className={`min-h-screen bg-black transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10 animate-fade-in">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-white to-gray-400 rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-lg">3D</span>
            </div>
            <h1 className="font-serif text-2xl font-bold text-white">PrintHub</h1>
          </Link>
          <Link href="/cart" className="relative p-2 text-white hover:bg-white/10 rounded-lg transition-colors">
            <CartIcon />
          </Link>
        </div>
      </header>

      {/* Back to Gallery */}
      <div className="fixed top-24 left-8 z-40 animate-fade-in">
        <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
          <svg
            className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back</span>
        </Link>
      </div>

      <div className="flex h-screen pt-16 overflow-hidden">
        {/* Image Section - 1:1 Aspect Ratio, Left Side */}
        <div className="flex-1 flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black p-8 overflow-hidden">
          <div className="relative w-full h-full max-w-2xl animate-fade-in">
            <div className="relative aspect-square w-full h-full flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-white/5 rounded-2xl opacity-50" />
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-contain p-8 group-hover:scale-105 transition-transform duration-500"
                priority
              />
              {/* Decorative border effect */}
              <div className="absolute inset-0 rounded-2xl border border-white/20 shadow-2xl shadow-white/5" />
              <div className="absolute inset-1 rounded-2xl border border-white/10" />
            </div>
          </div>
        </div>

        {/* Details Section - Right Side with Scrollable Content */}
        <div className="flex-1 overflow-y-auto bg-black border-l border-white/10">
          <div className="p-8 md:p-12 max-w-2xl animate-fade-in">
            {/* Product Header */}
            <div className="mb-8">
              <span className="inline-block px-3 py-1 bg-white/10 text-gray-300 text-sm font-medium rounded-full mb-4 hover:bg-white/20 transition-colors">
                {product.category}
              </span>
              <h1 className="font-serif text-5xl font-bold text-white mb-4 leading-tight">{product.name}</h1>
              <p className="text-gray-400 text-lg">{product.description}</p>
            </div>

            {/* Price Display */}
            <div className="mb-8 p-6 bg-gradient-to-r from-white/5 to-white/[2%] rounded-xl border border-white/10 hover:border-white/20 transition-all">
              <div className="flex items-baseline gap-2">
                <span className="text-gray-400 text-sm">Starting at</span>
                <span className="font-serif text-4xl font-bold text-white">${product.price.toFixed(2)}</span>
              </div>
            </div>

            {/* Specifications */}
            <div className="mb-8">
              <h3 className="font-serif text-lg font-bold text-white mb-4">Specifications</h3>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div
                    key={key}
                    className="p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 transition-all hover:bg-white/[7%]"
                  >
                    <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">
                      {key.replace(/([A-Z])/g, " $1")}
                    </p>
                    <p className="text-white font-semibold">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Material Selection */}
            <div className="mb-8">
              <h3 className="font-serif text-lg font-bold text-white mb-4">Select Material</h3>
              <div className="space-y-3">
                {product.materials.map((material) => (
                  <label
                    key={material.id}
                    className="block p-4 border rounded-lg cursor-pointer transition-all hover:shadow-lg hover:shadow-white/5"
                    style={{
                      borderColor: selectedMaterial === material.id ? "#ffffff" : "rgba(255,255,255,0.1)",
                      backgroundColor:
                        selectedMaterial === material.id ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.03)",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="material"
                        value={material.id}
                        checked={selectedMaterial === material.id}
                        onChange={(e) => setSelectedMaterial(e.target.value)}
                        className="accent-white w-4 h-4"
                      />
                      <div className="flex-grow">
                        <p className="font-semibold text-white">{material.name}</p>
                        <p className="text-gray-400 text-sm">{material.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-bold">
                          {material.price > 0 ? `+$${material.price.toFixed(2)}` : "Base"}
                        </p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Quantity Selection */}
            <div className="mb-8">
              <label className="font-serif text-lg font-bold text-white block mb-4">Quantity</label>
              <div className="flex items-center border border-white/20 rounded-lg bg-white/5 hover:bg-white/10 transition-colors w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 hover:bg-white/10 transition-colors text-white font-semibold"
                >
                  −
                </button>
                <span className="px-6 py-3 border-l border-r border-white/20 text-white font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 hover:bg-white/10 transition-colors text-white font-semibold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total Price */}
            <div className="mb-8 p-6 bg-gradient-to-r from-white/10 to-white/5 rounded-xl border border-white/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400">Total Price:</span>
                <span className="font-serif text-3xl font-bold text-white">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 mb-12">
              <button
                onClick={handleAddToCart}
                className="w-full py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-200 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl hover:shadow-white/20"
              >
                Add to Cart
              </button>
              <button
                onClick={() => {
                  handleAddToCart()
                  setTimeout(() => router.push("/cart"), 500)
                }}
                className="w-full py-4 bg-white/10 text-white font-bold rounded-lg hover:bg-white/20 active:scale-95 transition-all duration-200 border border-white/20 hover:border-white/40"
              >
                Buy Now
              </button>
            </div>

            {/* Reviews Section */}
            {product.reviews.length > 0 && (
              <div className="mb-8">
                <h3 className="font-serif text-lg font-bold text-white mb-6">Customer Reviews</h3>
                <div className="space-y-4">
                  {product.reviews.map((review) => (
                    <div
                      key={review.id}
                      className="p-5 bg-white/5 rounded-lg border border-white/10 hover:border-white/20 hover:bg-white/[7%] transition-all"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <p className="font-semibold text-white">{review.author}</p>
                        <div className="flex gap-1">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <svg key={i} className="w-4 h-4 fill-yellow-400" viewBox="0 0 20 20">
                              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-400 text-sm">{review.comment}</p>
                      <p className="text-gray-500 text-xs mt-2">{review.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Notification */}
      {showNotification && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg animate-slide-up z-50">
          ✓ Added to cart successfully!
        </div>
      )}
    </main>
  )
}
