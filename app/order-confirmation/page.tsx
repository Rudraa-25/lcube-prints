"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import type { Order } from "@/lib/types"
import CartIcon from "@/components/CartIcon"

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState<Order | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const orders = JSON.parse(localStorage.getItem("orders") || "[]")
    if (orders.length > 0) {
      setOrder(orders[orders.length - 1])
    }
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <main className="min-h-screen bg-black">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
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

      <div className="max-w-2xl mx-auto px-4 py-16 pt-32">
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-12 border border-white/10 text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/40">
              <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          <h1 className="font-serif text-4xl font-bold text-white mb-4">Order Confirmed!</h1>
          <p className="text-xl text-gray-300 mb-8">
            Thank you for your purchase. Your order has been received and will be processed shortly.
          </p>

          {order && (
            <div className="bg-white/5 rounded-lg p-8 mb-8 text-left border border-white/10">
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-1">Order Number</p>
                  <p className="text-white font-bold text-lg">{order.id}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-1">Order Date</p>
                  <p className="text-white font-bold text-lg">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-1">Customer Name</p>
                  <p className="text-white font-bold text-lg">{order.customerInfo.name}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-1">Email</p>
                  <p className="text-white font-bold text-lg">{order.customerInfo.email}</p>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6">
                <p className="text-gray-400 text-sm font-medium mb-3">Shipping Address</p>
                <p className="text-gray-300">{order.customerInfo.address}</p>
              </div>

              <div className="border-t border-white/10 mt-6 pt-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-medium">Order Total</span>
                  <span className="font-serif text-2xl font-bold text-white">${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-3">
            <p className="text-gray-400 mb-6">
              We've sent a confirmation email to your inbox. You can track your order using your order number.
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 to-black border-t border-white/10 mt-16 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <p>© 2025 PrintHub. Premium 3D Printing Services.</p>
        </div>
      </footer>
    </main>
  )
}
