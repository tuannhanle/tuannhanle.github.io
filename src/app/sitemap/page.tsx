import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Map, ExternalLink, ArrowRight, Home, Package, Users, Phone, FileText, Shield } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

export default function SitemapPage() {
  const sitemapStructure = [
    {
      title: 'Trang chủ',
      icon: Home,
      description: 'Trang chủ của website PharmaWeb',
      url: '/',
      children: [
        { name: 'Hero Section', url: '/#hero' },
        { name: 'Dịch vụ nổi bật', url: '/#services' },
        { name: 'Sản phẩm bán chạy', url: '/#products' },
        { name: 'Về chúng tôi', url: '/#about' },
        { name: 'Liên hệ', url: '/#contact' }
      ]
    },
    {
      title: 'Sản phẩm',
      icon: Package,
      description: 'Danh mục sản phẩm dược phẩm đa dạng',
      url: '/products',
      children: [
        { name: 'Thuốc kê đơn', url: '/products?category=prescription' },
        { name: 'Thuốc không kê đơn', url: '/products?category=otc' },
        { name: 'Thực phẩm chức năng', url: '/products?category=supplements' },
        { name: 'Vitamins & Khoáng chất', url: '/products?category=vitamins' },
        { name: 'Chăm sóc cá nhân', url: '/products?category=personal-care' }
      ]
    },
    {
      title: 'Về chúng tôi',
      icon: Users,
      description: 'Thông tin về công ty và đội ngũ',
      url: '/about',
      children: [
        { name: 'Lịch sử phát triển', url: '/about#history' },
        { name: 'Giá trị cốt lõi', url: '/about#values' },
        { name: 'Đội ngũ chuyên gia', url: '/about#team' },
        { name: 'Thành tựu', url: '/about#achievements' },
        { name: 'Chứng nhận', url: '/about#certifications' }
      ]
    },
    {
      title: 'Liên hệ',
      icon: Phone,
      description: 'Thông tin liên hệ và hỗ trợ khách hàng',
      url: '/contact',
      children: [
        { name: 'Form liên hệ', url: '/contact#form' },
        { name: 'Thông tin liên hệ', url: '/contact#info' },
        { name: 'Bản đồ', url: '/contact#map' },
        { name: 'Giờ làm việc', url: '/contact#hours' }
      ]
    }
  ]

  const legalPages = [
    {
      title: 'Chính sách bảo mật',
      icon: Shield,
      description: 'Thông tin về cách chúng tôi bảo vệ dữ liệu của bạn',
      url: '/privacy'
    },
    {
      title: 'Điều khoản sử dụng',
      icon: FileText,
      description: 'Điều khoản và điều kiện sử dụng website',
      url: '/terms'
    }
  ]

  const quickLinks = [
    { name: 'Tìm kiếm sản phẩm', url: '/products' },
    { name: 'Tư vấn miễn phí', url: '/contact' },
    { name: 'Hotline: 0123 456 789', url: 'tel:0123456789' },
    { name: 'Email: info@pharmaweb.com', url: 'mailto:info@pharmaweb.com' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">
              <Map className="mr-2 h-4 w-4" />
              Cấu trúc website
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Sitemap
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Khám phá cấu trúc website PharmaWeb và tìm kiếm thông tin bạn cần một cách dễ dàng.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12 -mt-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-0 shadow-lg glass-card">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-gray-900">
                Liên kết nhanh
              </CardTitle>
              <CardDescription>
                Truy cập nhanh các trang quan trọng
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickLinks.map((link, index) => (
                  <Link 
                    key={index} 
                    href={link.url}
                    className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-all duration-300 group"
                  >
                    <span className="font-medium text-gray-900 group-hover:text-primary-600">
                      {link.name}
                    </span>
                    <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Sitemap Structure */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Cấu trúc website
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tổng quan về các trang và chức năng chính của website PharmaWeb
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {sitemapStructure.map((section, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 border-0 glass-card">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-primary-100 w-10 h-10 rounded-full flex items-center justify-center">
                      <section.icon className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold text-gray-900">
                        {section.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        {section.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <Link 
                      href={section.url}
                      className="flex items-center justify-between p-3 rounded-lg bg-primary-50 hover:bg-primary-100 transition-colors group"
                    >
                      <span className="font-medium text-primary-700">Trang chính</span>
                      <ExternalLink className="h-4 w-4 text-primary-600 group-hover:scale-110 transition-transform" />
                    </Link>
                    <div className="space-y-1">
                      {section.children.map((child, i) => (
                        <Link 
                          key={i} 
                          href={child.url}
                          className="flex items-center justify-between p-2 rounded hover:bg-gray-50 transition-colors group"
                        >
                          <span className="text-gray-700 group-hover:text-gray-900">
                            {child.name}
                          </span>
                          <ArrowRight className="h-3 w-3 text-gray-400 group-hover:text-primary-600 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Legal Pages */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trang pháp lý
            </h2>
            <p className="text-lg text-gray-600">
              Các trang quan trọng về chính sách và điều khoản
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {legalPages.map((page, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 border-0 glass-card">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-primary-100 w-10 h-10 rounded-full flex items-center justify-center">
                      <page.icon className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold text-gray-900">
                        {page.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        {page.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Link 
                    href={page.url}
                    className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Xem chi tiết
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Information */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-0 shadow-lg glass-card">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-gray-900">
                Thông tin SEO
              </CardTitle>
              <CardDescription>
                Website được tối ưu hóa cho công cụ tìm kiếm
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">500+</div>
                  <div className="text-gray-600">Sản phẩm dược phẩm</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">20+</div>
                  <div className="text-gray-600">Danh mục sản phẩm</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">100%</div>
                  <div className="text-gray-600">Tối ưu SEO</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Không tìm thấy thông tin bạn cần?
          </h2>
          <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
            Liên hệ với chúng tôi để được hỗ trợ và tư vấn chi tiết
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-primary-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              <Phone className="mr-2 h-4 w-4" />
              Liên hệ ngay
            </Link>
            <Link 
              href="tel:0123456789"
              className="inline-flex items-center justify-center px-6 py-3 border border-white text-white rounded-lg font-medium hover:bg-white hover:text-primary-600 transition-colors"
            >
              Gọi hotline: 0123 456 789
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
