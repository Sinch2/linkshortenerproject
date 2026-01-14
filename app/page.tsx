'use client'

import { useRouter } from 'next/navigation'
import { useUser } from '@clerk/nextjs'
import { useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Link2, BarChart3, Lock, Zap, Share2, Globe } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const { isSignedIn, isLoaded } = useUser()

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.push('/dashboard')
    }
  }, [isLoaded, isSignedIn, router])

  if (!isLoaded) return null

  const features = [
    {
      icon: Link2,
      title: 'Instant Link Shortening',
      description: 'Convert long URLs into concise, shareable links in seconds with a single click.',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Track clicks, geographic data, and device information for comprehensive insights.',
    },
    {
      icon: Lock,
      title: 'Secure & Private',
      description: 'Your links are protected with encryption and privacy-focused security measures.',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Experience blazing-fast redirects with global CDN distribution and optimization.',
    },
    {
      icon: Share2,
      title: 'Easy Sharing',
      description: 'Share your shortened links across social media, email, and messaging platforms effortlessly.',
    },
    {
      icon: Globe,
      title: 'Custom Domains',
      description: 'Use your own domain for branded links that reflect your personal or business identity.',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-2">
              <Link2 className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-slate-900">LinkShortener</span>
            </div>
            <div className="flex gap-3">
              <Link href="/sign-in">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/sign-up">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
            {/* Left Content */}
            <div className="flex flex-col justify-center space-y-6">
              <div className="space-y-4">
                <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
                  Shorten URLs,{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    Expand Possibilities
                  </span>
                </h1>
                <p className="text-xl text-slate-600">
                  Create short, memorable links in seconds. Track analytics, customize your URLs, and share with confidence.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/sign-up" className="flex-1 sm:flex-none">
                  <Button size="lg" className="w-full">
                    Start Shortening Now
                  </Button>
                </Link>
                <Link href="/sign-in" className="flex-1 sm:flex-none">
                  <Button size="lg" variant="outline" className="w-full">
                    Sign In
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-slate-500">
                ✨ Free to use. No credit card required. Join thousands of users today.
              </p>
            </div>

            {/* Right Visual */}
            <div className="flex items-center justify-center">
              <div className="relative h-96 w-full rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 p-8 shadow-xl ring-1 ring-blue-200">
                <div className="space-y-4">
                  <div className="rounded-lg bg-white p-4 shadow-sm">
                    <p className="text-sm font-medium text-slate-600">Original URL</p>
                    <p className="mt-1 truncate text-sm text-slate-900">
                      https://example.com/very-long-url-that-is-hard-to-share?param=value
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <div className="rounded-full bg-blue-100 p-3">
                      <Link2 className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="rounded-lg bg-white p-4 shadow-sm ring-2 ring-blue-500">
                    <p className="text-sm font-medium text-slate-600">Short URL</p>
                    <p className="mt-1 text-lg font-bold text-blue-600">short.link/abc123</p>
                  </div>
                  <div className="rounded-lg bg-gradient-to-r from-blue-50 to-cyan-50 p-4">
                    <p className="text-center text-sm font-medium text-slate-600">
                      📊 5,234 clicks • 42 countries
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-slate-200 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold text-slate-900">Why Choose LinkShortener?</h2>
            <p className="mt-4 text-lg text-slate-600">
              Powerful features designed to help you manage and track your links effectively.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="border-slate-200 hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="mb-2 inline-block rounded-lg bg-blue-50 p-3">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-t border-slate-200 bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 text-center sm:grid-cols-3">
            <div>
              <p className="text-5xl font-bold text-white">10K+</p>
              <p className="mt-2 text-blue-100">Active Users</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-white">50M+</p>
              <p className="mt-2 text-blue-100">Links Created</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-white">99.9%</p>
              <p className="mt-2 text-blue-100">Uptime</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-slate-200 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Ready to shorten your links?
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Join thousands of users who are already using LinkShortener to create and manage their short links with ease.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/sign-up" className="flex-1 sm:flex-none">
              <Button size="lg" className="w-full">
                Create Your First Link
              </Button>
            </Link>
            <Link href="/sign-in" className="flex-1 sm:flex-none">
              <Button size="lg" variant="outline" className="w-full">
                Already a member? Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <Link2 className="h-6 w-6 text-blue-600" />
              <span className="font-bold text-slate-900">LinkShortener</span>
            </div>
            <p className="text-center text-sm text-slate-600">
              © 2026 LinkShortener. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
