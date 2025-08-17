'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { 
  Search, Filter, Calendar, User, Eye, ArrowRight, 
  BookOpen, Microscope, Pill, Globe, TrendingUp, Star,
  Tag, Clock, Share2, Bookmark, MessageCircle
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  const categories = [
    { value: 'all', label: 'Tất cả bài viết', icon: BookOpen },
    { value: 'clinical', label: 'Dược phẩm lâm sàng', icon: Pill },
    { value: 'research', label: 'Nghiên cứu y tế', icon: Microscope },
    { value: 'global', label: 'Y tế toàn cầu', icon: Globe },
    { value: 'education', label: 'Giáo dục bệnh nhân', icon: BookOpen },
    { value: 'trends', label: 'Xu hướng y tế', icon: TrendingUp }
  ]

  const blogPosts = [
    {
      id: 1,
      title: 'Hướng dẫn mới về điều trị tiểu đường type 2: Cập nhật từ ADA 2024',
      category: 'clinical',
      author: 'TS. Nguyễn Văn A',
      date: '15/01/2024',
      readTime: '8 phút',
      views: 1247,
      image: '💊',
      excerpt: 'Cập nhật mới nhất từ Hiệp hội Đái tháo đường Hoa Kỳ (ADA) về điều trị tiểu đường type 2, bao gồm các thuốc mới và phác đồ điều trị tối ưu.',
      tags: ['Tiểu đường', 'ADA 2024', 'Điều trị', 'Thuốc mới'],
      featured: true,
      rating: 4.9
    },
    {
      id: 2,
      title: 'Tương tác thuốc nguy hiểm: Những điều dược sĩ cần biết',
      category: 'clinical',
      author: 'DS. Trần Thị B',
      date: '12/01/2024',
      readTime: '12 phút',
      views: 892,
      image: '⚠️',
      excerpt: 'Phân tích chi tiết về các tương tác thuốc nguy hiểm thường gặp trong thực hành lâm sàng và cách phòng tránh.',
      tags: ['Tương tác thuốc', 'An toàn', 'Lâm sàng', 'Dược sĩ'],
      featured: false,
      rating: 4.8
    },
    {
      id: 3,
      title: 'Xu hướng y tế toàn cầu 2024: AI trong chẩn đoán và điều trị',
      category: 'trends',
      author: 'Dr. Michael Chen',
      date: '10/01/2024',
      readTime: '15 phút',
      views: 1567,
      image: '🤖',
      excerpt: 'Khám phá cách trí tuệ nhân tạo đang thay đổi ngành y tế toàn cầu, từ chẩn đoán đến điều trị cá thể hóa.',
      tags: ['AI', 'Y tế số', 'Chẩn đoán', 'Toàn cầu'],
      featured: true,
      rating: 4.7
    },
    {
      id: 4,
      title: 'Nghiên cứu mới: Thuốc kháng sinh thế hệ mới chống lại siêu vi khuẩn',
      category: 'research',
      author: 'Prof. Elena Rodriguez',
      date: '08/01/2024',
      readTime: '10 phút',
      views: 743,
      image: '🔬',
      excerpt: 'Báo cáo về nghiên cứu đột phá trong phát triển thuốc kháng sinh mới để chống lại các siêu vi khuẩn kháng thuốc.',
      tags: ['Kháng sinh', 'Siêu vi khuẩn', 'Nghiên cứu', 'FDA'],
      featured: false,
      rating: 4.6
    },
    {
      id: 5,
      title: 'Giáo dục bệnh nhân: Cách truyền đạt thông tin y tế hiệu quả',
      category: 'education',
      author: 'DS. Lê Văn C',
      date: '05/01/2024',
      readTime: '6 phút',
      views: 634,
      image: '📚',
      excerpt: 'Hướng dẫn thực tế về cách dược sĩ có thể truyền đạt thông tin y tế phức tạp một cách dễ hiểu cho bệnh nhân.',
      tags: ['Giáo dục', 'Bệnh nhân', 'Truyền thông', 'Dược sĩ'],
      featured: false,
      rating: 4.5
    },
    {
      id: 6,
      title: 'Y tế toàn cầu: Thách thức và cơ hội trong thời đại số',
      category: 'global',
      author: 'Dr. Sarah Johnson',
      date: '03/01/2024',
      readTime: '14 phút',
      views: 1123,
      image: '🌍',
      excerpt: 'Phân tích về những thách thức và cơ hội mà ngành y tế toàn cầu đang đối mặt trong kỷ nguyên số.',
      tags: ['Toàn cầu', 'Y tế số', 'Thách thức', 'Cơ hội'],
      featured: false,
      rating: 4.4
    }
  ]

  const popularPosts = [
    {
      id: 1,
      title: 'Hướng dẫn mới về điều trị tiểu đường type 2',
      views: 1247,
      category: 'clinical'
    },
    {
      id: 3,
      title: 'Xu hướng y tế toàn cầu 2024: AI trong chẩn đoán',
      views: 1567,
      category: 'trends'
    },
    {
      id: 2,
      title: 'Tương tác thuốc nguy hiểm: Những điều cần biết',
      views: 892,
      category: 'clinical'
    }
  ]

  const tags = [
    'Tiểu đường', 'Tương tác thuốc', 'AI', 'Kháng sinh', 'Giáo dục', 
    'Toàn cầu', 'Lâm sàng', 'Nghiên cứu', 'FDA', 'Y tế số'
  ]

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeTab === 'all' || post.category === activeTab
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero py-20 lg:py-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-6 bg-white/20 text-white border-white/30 hover:bg-white/30 glass-badge">
            📚 Knowledge Hub
          </Badge>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
            Trung tâm kiến thức
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              y tế toàn cầu
            </span>
          </h1>
          <p className="text-xl mb-8 text-white/90 leading-relaxed max-w-3xl mx-auto">
            Chia sẻ kiến thức chuyên sâu về dược phẩm lâm sàng, nghiên cứu y tế 
            và xu hướng toàn cầu từ các chuyên gia hàng đầu.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Tìm kiếm bài viết..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 py-3 text-lg bg-white/90 backdrop-blur-sm border-white/20 focus:bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Category Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
                <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 bg-neutral-100 p-1 rounded-xl">
                  {categories.map((category) => (
                    <TabsTrigger
                      key={category.value}
                      value={category.value}
                      className="data-[state=active]:bg-white data-[state=active]:text-[#3B82F6] flex items-center gap-2"
                    >
                      <category.icon className="h-4 w-4" />
                      <span className="hidden md:inline">{category.label}</span>
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>

              {/* Blog Posts */}
              <div className="space-y-8">
                {filteredPosts.map((post) => (
                  <Card key={post.id} className="group hover:shadow-xl transition-all duration-500 border-0 glass-card">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-6">
                        <div className="text-4xl flex-shrink-0">{post.image}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-4 mb-4">
                            <Badge variant="outline" className="text-xs">
                              {categories.find(cat => cat.value === post.category)?.label}
                            </Badge>
                            {post.featured && (
                              <Badge className="bg-cyan-500 text-white text-xs">
                                Nổi bật
                              </Badge>
                            )}
                          </div>
                          
                          <CardTitle className="text-2xl font-bold text-neutral-900 group-hover:text-[#3B82F6] transition-colors mb-4">
                            {post.title}
                          </CardTitle>
                          
                          <CardDescription className="text-neutral-600 leading-relaxed mb-6">
                            {post.excerpt}
                          </CardDescription>
                          
                          {/* Tags */}
                          <div className="flex flex-wrap gap-2 mb-6">
                            {post.tags.map((tag, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          
                          {/* Meta Info */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-6 text-sm text-neutral-500">
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4" />
                                {post.author}
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                {post.date}
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                {post.readTime}
                              </div>
                              <div className="flex items-center gap-2">
                                <Eye className="h-4 w-4" />
                                {post.views}
                              </div>
                                                             <div className="flex items-center gap-1">
                                 <Star className="h-4 w-4 text-cyan-500 fill-current" />
                                 {post.rating}
                               </div>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              <Button variant="ghost" size="sm" className="text-neutral-500 hover:text-[#3B82F6]">
                                <Bookmark className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-neutral-500 hover:text-[#3B82F6]">
                                <Share2 className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="text-[#3B82F6] hover:text-[#2563EB]">
                                Đọc thêm
                                <ArrowRight className="ml-1 h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="space-y-8">
                
                {/* Popular Posts */}
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-neutral-900">
                      Bài viết phổ biến
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {popularPosts.map((post, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="text-2xl">{index + 1}</div>
                          <div className="flex-1">
                            <h4 className="font-medium text-neutral-900 text-sm leading-tight mb-1">
                              {post.title}
                            </h4>
                            <div className="flex items-center gap-2 text-xs text-neutral-500">
                              <Eye className="h-3 w-3" />
                              {post.views} lượt xem
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Categories */}
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-neutral-900">
                      Danh mục
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {categories.slice(1).map((category) => (
                        <Button
                          key={category.value}
                          variant="ghost"
                          className="w-full justify-start text-neutral-600 hover:text-[#3B82F6]"
                          onClick={() => setActiveTab(category.value)}
                        >
                          <category.icon className="h-4 w-4 mr-2" />
                          {category.label}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Tags */}
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold text-neutral-900">
                      Tags phổ biến
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs cursor-pointer hover:bg-[#3B82F6] hover:text-white">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Newsletter */}
                <Card className="glass-card bg-gradient-to-br from-[#3B82F6]/10 to-cyan-500/10">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl mb-4">📧</div>
                    <h3 className="font-bold text-neutral-900 mb-2">
                      Đăng ký nhận tin tức
                    </h3>
                    <p className="text-sm text-neutral-600 mb-4">
                      Nhận bài viết mới nhất về y tế toàn cầu
                    </p>
                    <Input
                      type="email"
                      placeholder="Email của bạn"
                      className="mb-3"
                    />
                    <Button className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white">
                      Đăng ký
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
