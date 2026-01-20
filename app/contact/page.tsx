"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: "", email: "", subject: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <main className="min-h-screen bg-black pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="animate-fade-in">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8 font-mono text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Gallery
          </Link>

          <div className="mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Get in Touch</h1>
            <p className="text-white/60 font-mono text-sm md:text-base">
              Have questions about our 3D printing services? We&apos;d love to hear from you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 animate-slide-up">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-white/80 font-mono text-sm">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded text-white placeholder-white/30 font-mono text-sm focus:border-white/30 focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-white/20"
                placeholder="Your name"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-white/80 font-mono text-sm">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded text-white placeholder-white/30 font-mono text-sm focus:border-white/30 focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-white/20"
                placeholder="your@email.com"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="subject" className="block text-white/80 font-mono text-sm">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded text-white placeholder-white/30 font-mono text-sm focus:border-white/30 focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-white/20"
                placeholder="What is this about?"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="block text-white/80 font-mono text-sm">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded text-white placeholder-white/30 font-mono text-sm focus:border-white/30 focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-white/20 resize-none"
                placeholder="Your message here..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-white text-black font-mono text-sm font-semibold rounded hover:bg-white/90 transition-all duration-300 active:scale-95"
            >
              Send Message
            </button>

            {submitted && (
              <div className="p-4 bg-white/10 border border-white/20 rounded animate-fade-in">
                <p className="text-white font-mono text-sm text-center">
                  ✓ Message sent! We&apos;ll get back to you soon.
                </p>
              </div>
            )}
          </form>

          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-white/40 font-mono text-xs uppercase tracking-wider mb-2">Email</h3>
                <p className="text-white font-mono text-sm">contact@printhub.com</p>
              </div>
              <div>
                <h3 className="text-white/40 font-mono text-xs uppercase tracking-wider mb-2">Phone</h3>
                <p className="text-white font-mono text-sm">+1 (555) 123-4567</p>
              </div>
              <div>
                <h3 className="text-white/40 font-mono text-xs uppercase tracking-wider mb-2">Location</h3>
                <p className="text-white font-mono text-sm">San Francisco, CA</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
