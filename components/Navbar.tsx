"use client"

import Link from "next/link"
import CartIcon from "./CartIcon"
import { Grid2x2, Mail } from "lucide-react"

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
        {/* Logo and Name */}
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 bg-gradient-to-br from-white to-gray-400 rounded-lg flex items-center justify-center">
            <span className="text-black font-bold text-lg">3D</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-white">PrintHub</h1>
        </Link>

        {/* Icons */}
        <div className="flex items-center gap-8">
          <Link href="/gallery" className="text-white hover:opacity-70 transition-opacity">
            <Grid2x2 className="w-6 h-6" />
          </Link>

          <Link href="/contact" className="text-white hover:opacity-70 transition-opacity">
            <Mail className="w-6 h-6" />
          </Link>

          <Link href="/cart" className="text-white hover:opacity-70 transition-opacity">
            <CartIcon />
          </Link>
        </div>
      </div>
    </header>
  )
}
