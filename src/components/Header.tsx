'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Pill, Phone, ShoppingCart, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { getHeaderData } from '@/lib/data'

const Header = () => {
  const data = getHeaderData()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigation = data.navigation.main

  const quickActions = [
    { name: 'Hotline 24/7', href: 'tel:0123456789', icon: Phone, description: '0123 456 789' },
    { name: data.actions.primary.label, href: data.actions.primary.href, icon: User, description: 'Tư vấn miễn phí' },
    { name: data.actions.secondary.label, href: data.actions.secondary.href, icon: ShoppingCart, description: 'Xem dự án' },
  ]

  return (
    <header
      className={cn(
        'transition-all duration-500 sticky top-0 z-50 glass-nav',
        mounted && 'fade-in-down',
        scrolled && 'shadow-lg border-b border-primary-50'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-[#3B82F6] p-2 rounded-lg shadow-md">
              <Pill className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <Link href="/" className="text-2xl font-bold text-[#3B82F6] hover:text-[#2563EB] transition-colors">
                {data.logo.name}
              </Link>
              <Badge variant="secondary" className="text-xs w-fit glass-badge">
                {data.logo.badge}
              </Badge>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2">
            {navigation.map((item) => (
              <Button
                key={item.label}
                variant="ghost"
                className="text-gray-700 hover:text-primary-600 hover:bg-primary-50 font-medium"
                asChild
              >
                <Link href={item.href}>
                  {item.label}
                </Link>
              </Button>
            ))}
          </nav>

          {/* Desktop Quick Actions */}
          <div className="hidden md:flex items-center space-x-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="tel:0123456789">
                <Phone className="w-4 h-4 mr-2" />
                <span className="hidden lg:inline">0123 456 789</span>
              </Link>
            </Button>
            <Button className="button-glass text-white border-0 shadow-md hover:shadow-lg" size="sm" asChild>
              <Link href={data.actions.primary.href}>
                {data.actions.primary.label}
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Sheet */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-gray-700 hover:text-primary-600">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetHeader>
                  <SheetTitle className="flex items-center space-x-2">
                    <div className="bg-primary-500 p-2 rounded-lg">
                      <Pill className="h-5 w-5 text-white" />
                    </div>
                    <span>{data.logo.name}</span>
                  </SheetTitle>
                </SheetHeader>
                
                <div className="mt-6 space-y-6">
                  {/* Navigation */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Điều hướng</h3>
                    <div className="space-y-2">
                      {navigation.map((item) => (
                        <Button
                          key={item.label}
                          variant="ghost"
                          className="w-full justify-start text-left p-3 h-auto"
                          asChild
                        >
                          <Link href={item.href}>
                            <div>
                              <div className="font-medium text-gray-900">{item.label}</div>
                              <div className="text-sm text-gray-500">
                                {item.submenu ? `${item.submenu.length} dịch vụ` : 'Trang chính'}
                              </div>
                            </div>
                          </Link>
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Quick Actions */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Liên hệ nhanh</h3>
                    <div className="space-y-2">
                      {quickActions.map((action) => (
                        <Button
                          key={action.name}
                          variant="outline"
                          className="w-full justify-start p-3 h-auto"
                          asChild
                        >
                          <Link href={action.href}>
                            <action.icon className="w-4 h-4 mr-3" />
                            <div className="text-left">
                              <div className="font-medium">{action.name}</div>
                              <div className="text-sm text-gray-500">{action.description}</div>
                            </div>
                          </Link>
                        </Button>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* CTA */}
                  <div className="space-y-3">
                    <Button className="w-full" asChild>
                      <Link href={data.actions.primary.href}>
                        {data.actions.primary.label}
                      </Link>
                    </Button>
                    <Badge variant="secondary" className="w-full justify-center py-2">
                      ⭐ Được 10,000+ khách hàng tin tưởng
                    </Badge>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
