"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { products } from "@/lib/products"
import type { CartItem } from "@/lib/types"
import { useRouter } from "next/navigation"
import CartIcon from "@/components/CartIcon"

export default function CheckoutPage() {
  const router = useRouter()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [mounted, setMounted] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  })
  const [orderPlaced, setOrderPlaced] = useState(false)

  useEffect(() => {
    setMounted(true)
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")
    setCartItems(cart)
    setTimeout(() => setIsLoaded(true), 50)
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.firstName || !formData.email || !formData.address || !formData.cardNumber) {
      alert("Please fill in all required fields")
      return
    }

    const order = {
      id: `ORD-${Date.now()}`,
      items: cartItems,
      total: calculateTotal() + 15 + calculateTotal() * 0.08,
      customerInfo: {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        address: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}`,
      },
      status: "pending" as const,
      createdAt: new Date().toISOString(),
    }

    const orders = JSON.parse(localStorage.getItem("orders") || "[]")
    orders.push(order)
    localStorage.setItem("orders", JSON.stringify(orders))
    localStorage.removeItem("cart")
    window.dispatchEvent(new Event("cartUpdated"))

    setOrderPlaced(true)
    setTimeout(() => {
      router.push("/order-confirmation")
    }, 2000)
  }

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const product = products.find((p) => p.id === item.productId)
      const material = product?.materials.find((m) => m.id === item.selectedMaterial)
      return total + ((product?.price || 0) + (material?.price || 0)) * item.quantity
    }, 0)
  }

  if (!mounted) {
    return null
  }

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-black">
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10 animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-gradient-to-br from-white to-gray-400 rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">3D</span>
              </div>
              <h1 className="font-serif text-2xl font-bold text-white">PrintHub</h1>
            </Link>
          </div>
        </header>
        <div className="max-w-7xl mx-auto px-4 py-12 pt-24 text-center">
          <h1 className="font-serif text-3xl font-bold text-white mb-4 animate-fade-in">Cart is empty</h1>
          <Link href="/" className="text-gray-300 hover:text-white transition-colors">
            Back to Gallery
          </Link>
        </div>
      </main>
    )
  }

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

      <div className="max-w-7xl mx-auto px-4 py-12 pt-24">
        <h1 className="font-serif text-4xl font-bold text-white mb-12 animate-fade-in">Checkout</h1>

        {orderPlaced ? (
          <div className="bg-green-500/20 border border-green-500/40 rounded-xl p-12 text-center animate-fade-in">
            <div className="mb-4">
              <svg
                className="w-16 h-16 mx-auto text-green-400 animate-bounce"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Order Placed Successfully!</h2>
            <p className="text-gray-300">Redirecting to confirmation...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <form onSubmit={handleSubmitOrder} className="lg:col-span-2">
              <div className="space-y-8">
                {/* Shipping Information */}
                <div
                  className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300 hover:shadow-lg hover:shadow-white/5 animate-fade-in"
                  style={{ animationDelay: "0.1s" }}
                >
                  <h2 className="font-serif text-2xl font-bold text-white mb-6">Shipping Information</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name *"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="col-span-1 px-4 py-3 border border-white/20 bg-white/5 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40 hover:border-white/30 transition-all duration-200"
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="col-span-1 px-4 py-3 border border-white/20 bg-white/5 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40 hover:border-white/30 transition-all duration-200"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="Email *"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="col-span-2 px-4 py-3 border border-white/20 bg-white/5 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40 hover:border-white/30 transition-all duration-200"
                    />
                    <input
                      type="text"
                      name="address"
                      placeholder="Street Address *"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="col-span-2 px-4 py-3 border border-white/20 bg-white/5 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40 hover:border-white/30 transition-all duration-200"
                    />
                    <input
                      type="text"
                      name="city"
                      placeholder="City"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="col-span-1 px-4 py-3 border border-white/20 bg-white/5 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40 hover:border-white/30 transition-all duration-200"
                    />
                    <input
                      type="text"
                      name="state"
                      placeholder="State"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="col-span-1 px-4 py-3 border border-white/20 bg-white/5 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40 hover:border-white/30 transition-all duration-200"
                    />
                    <input
                      type="text"
                      name="zipCode"
                      placeholder="ZIP Code"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      className="col-span-2 px-4 py-3 border border-white/20 bg-white/5 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40 hover:border-white/30 transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Payment Information */}
                <div
                  className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300 hover:shadow-lg hover:shadow-white/5 animate-fade-in"
                  style={{ animationDelay: "0.2s" }}
                >
                  <h2 className="font-serif text-2xl font-bold text-white mb-6">Payment Information</h2>
                  <div className="space-y-4">
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="Card Number *"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      maxLength={19}
                      className="w-full px-4 py-3 border border-white/20 bg-white/5 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40 hover:border-white/30 transition-all duration-200"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        name="expiryDate"
                        placeholder="MM/YY"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        className="px-4 py-3 border border-white/20 bg-white/5 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40 hover:border-white/30 transition-all duration-200"
                      />
                      <input
                        type="text"
                        name="cvv"
                        placeholder="CVV"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        maxLength={4}
                        className="px-4 py-3 border border-white/20 bg-white/5 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40 hover:border-white/30 transition-all duration-200"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-4">* Demo mode - use any card number for testing</p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-200 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl animate-fade-in"
                style={{ animationDelay: "0.3s" }}
              >
                Place Order
              </button>
            </form>

            {/* Order Summary */}
            <div
              className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-8 border border-white/10 hover:border-white/30 transition-all duration-300 h-fit sticky top-24 hover:shadow-lg hover:shadow-white/5 animate-fade-in"
              style={{ animationDelay: "0.1s" }}
            >
              <h2 className="font-serif text-2xl font-bold text-white mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6 max-h-48 overflow-y-auto">
                {cartItems.map((item, idx) => {
                  const product = products.find((p) => p.id === item.productId)
                  if (!product) return null
                  return (
                    <div
                      key={idx}
                      className="text-sm text-gray-400 hover:text-gray-300 transition-colors p-2 rounded hover:bg-white/5"
                    >
                      <p className="font-semibold text-white">{product.name}</p>
                      <p>x{item.quantity}</p>
                    </div>
                  )
                })}
              </div>

              <div className="space-y-3 border-t border-white/10 pt-6">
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
                <div className="border-t border-white/10 pt-3 flex justify-between">
                  <span className="font-serif font-bold text-white">Total</span>
                  <span className="font-serif font-bold text-xl text-white">
                    ${(calculateTotal() + 15 + calculateTotal() * 0.08).toFixed(2)}
                  </span>
                </div>
              </div>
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
