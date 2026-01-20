"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { products } from "@/lib/products"
import type { CartItem } from "@/lib/types"
import { useRouter } from "next/navigation"
import CartIcon from "@/components/CartIcon"

export default function CartPage() {
  const router = useRouter()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [mounted, setMounted] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setMounted(true)
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    setCartItems(cart)
    setTimeout(() => setIsLoaded(true), 50)
  }, [])

  const handleRemoveItem = (productId: string, materialId: string) => {
    const updated = cartItems.filter((item) => !(item.productId === productId && item.selectedMaterial === materialId))
    setCartItems(updated)
    localStorage.setItem("cart", JSON.stringify(updated))
    window.dispatchEvent(new Event("cartUpdated"))
  }

  const handleUpdateQuantity = (productId: string, materialId: string, quantity: number) => {
    const updated = cartItems.map((item) =>
      item.productId === productId && item.selectedMaterial === materialId
        ? { ...item, quantity: Math.max(1, quantity) }
        : item,
    )
    setCartItems(updated)
    localStorage.setItem("cart", JSON.stringify(updated))
    window.dispatchEvent(new Event("cartUpdated"))
  }

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const product = products.find((p) => p.id === item.productId)
      const material = product?.materials.find((m) => m.id === item.selectedMaterial)
      return total + ((product?.price || 0) + (material?.price || 0)) * item.quantity
    }, 0)
  }

  const handleCheckout = () => {
    if (cartItems.length === 0) return
    router.push("/checkout")
  }

  if (!mounted) {
    return null
  }

  return (
    <main className={`min-h-screen bg-black transition-opacity duration-500 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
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

      <div className="max-w-7xl mx-auto px-4 py-12 pt-24">
        <h1 className="font-serif text-4xl font-bold text-white mb-8 animate-fade-in">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-12 border border-white/10 text-center hover:border-white/30 transition-all duration-300 animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-4">Your cart is empty</h2>
            <p className="text-gray-400 mb-6">Start adding some amazing 3D printed products!</p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-white text-black rounded-lg hover:bg-gray-200 active:scale-95 transition-all duration-200 font-bold shadow-lg hover:shadow-xl"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item, idx) => {
                const product = products.find((p) => p.id === item.productId)
                const material = product?.materials.find((m) => m.id === item.selectedMaterial)
                if (!product || !material) return null

                const itemTotal = (product.price + material.price) * item.quantity

                return (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 border border-white/10 hover:border-white/30 hover:bg-gradient-to-br hover:from-gray-800 hover:to-black/80 hover:shadow-lg hover:shadow-white/5 transition-all duration-300 flex gap-6 animate-fade-in group"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div className="relative w-24 h-24 bg-gray-800 rounded-lg overflow-hidden flex-shrink-0 border border-white/10 group-hover:border-white/30 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-white/5">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>

                    <div className="flex-grow">
                      <h3 className="font-serif text-lg font-bold text-white">{product.name}</h3>
                      <p className="text-gray-400 text-sm mb-2">
                        Material: <span className="font-semibold text-white">{material.name}</span>
                      </p>
                      <p className="text-gray-400 text-sm">
                        Color: <span className="font-semibold text-white">{material.color}</span>
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-gray-400 text-sm mb-2">${(product.price + material.price).toFixed(2)} each</p>
                      <div className="flex items-center gap-2 mb-4 justify-end border border-white/20 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                        <button
                          onClick={() => handleUpdateQuantity(product.id, material.id, item.quantity - 1)}
                          className="px-3 py-2 hover:bg-white/10 transition-colors text-white font-semibold"
                        >
                          −
                        </button>
                        <span className="px-3 py-2 border-l border-r border-white/20 text-white font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleUpdateQuantity(product.id, material.id, item.quantity + 1)}
                          className="px-3 py-2 hover:bg-white/10 transition-colors text-white font-semibold"
                        >
                          +
                        </button>
                      </div>
                      <p className="font-serif font-bold text-lg text-white mb-4">${itemTotal.toFixed(2)}</p>
                      <button
                        onClick={() => handleRemoveItem(product.id, material.id)}
                        className="text-red-400 hover:text-red-300 hover:bg-red-400/10 px-3 py-2 rounded transition-all text-sm font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Order Summary */}
            <div
              className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300 h-fit sticky top-24 hover:shadow-lg hover:shadow-white/5 animate-fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              <h2 className="font-serif text-2xl font-bold text-white mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-400 hover:text-gray-300 transition-colors">
                  <span>Subtotal</span>
                  <span className="font-semibold">${calculateTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400 hover:text-gray-300 transition-colors">
                  <span>Shipping</span>
                  <span className="font-semibold">$15.00</span>
                </div>
                <div className="flex justify-between text-gray-400 hover:text-gray-300 transition-colors">
                  <span>Tax</span>
                  <span className="font-semibold">${(calculateTotal() * 0.08).toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6 mb-6">
                <div className="flex justify-between">
                  <span className="font-serif font-bold text-lg text-white">Total</span>
                  <span className="font-serif font-bold text-2xl text-white">
                    ${(calculateTotal() + 15 + calculateTotal() * 0.08).toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-200 active:scale-95 transition-all duration-200 mb-3 shadow-lg hover:shadow-xl"
              >
                Proceed to Checkout
              </button>
              <Link
                href="/"
                className="block text-center py-3 text-white font-semibold hover:bg-white/20 hover:border-white/40 transition-all duration-200 rounded-lg border border-white/20 group"
              >
                <span className="group-hover:-translate-x-1 transition-transform inline-block">Continue Shopping</span>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 to-black border-t border-white/10 mt-16 py-12 hover:border-white/20 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <p>© 2025 PrintHub. Premium 3D Printing Services.</p>
        </div>
      </footer>
    </main>
  )
}
