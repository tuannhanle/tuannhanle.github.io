'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { 
  Globe, Award, Users, Target, CheckCircle, Star, 
  ArrowRight, ExternalLink, Calendar, MapPin, FileText,
  Pill, Microscope, BookOpen, GraduationCap, Shield
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState('all')

  const portfolioCategories = [
    { value: 'all', label: 'Tất cả dự án' },
    { value: 'clinical', label: 'Dược phẩm lâm sàng' },
    { value: 'content', label: 'Viết nội dung y tế' },
    { value: 'research', label: 'Nghiên cứu dược phẩm' },
    { value: 'education', label: 'Giáo dục bệnh nhân' },
    { value: 'international', label: 'Dự án quốc tế' }
  ]

  const portfolioProjects = [
    {
      id: 1,
      title: 'Hướng dẫn điều trị tiểu đường quốc tế',
      slug: 'clinical-guidelines',
      category: 'clinical',
      client: 'WHO - Tổ chức Y tế Thế giới',
      year: '2024',
      location: 'Toàn cầu',
      description: 'Phát triển hướng dẫn điều trị tiểu đường type 2 cho 50+ quốc gia, bao gồm đánh giá thuốc và tương tác dược phẩm.',
      image: '💊',
      technologies: ['FDA Guidelines', 'EMA Standards', 'Clinical Trials'],
      results: [
        'Áp dụng tại 50+ quốc gia',
        'Giảm 30% biến chứng',
        'Được WHO công nhận'
      ],
      rating: 5.0,
      reviews: 89
    },
    {
      id: 2,
      title: 'Nội dung y tế cho Pfizer Việt Nam',
      category: 'content',
      client: 'Pfizer Vietnam',
      year: '2024',
      location: 'Việt Nam',
      description: 'Viết nội dung y tế SEO cho website Pfizer Việt Nam, bao gồm thông tin thuốc và giáo dục bệnh nhân.',
      image: '✍️',
      technologies: ['SEO Medical Content', 'Patient Education', 'Multilingual'],
      results: [
        'Tăng 150% traffic',
        'Top 3 Google search',
        '95% user satisfaction'
      ],
      rating: 4.9,
      reviews: 156
    },
    {
      id: 3,
      title: 'Nghiên cứu thuốc kháng sinh mới',
      category: 'research',
      client: 'Roche Pharmaceuticals',
      year: '2023',
      location: 'Thụy Sĩ',
      description: 'Tham gia nghiên cứu và phát triển thuốc kháng sinh thế hệ mới, đánh giá hiệu quả và an toàn.',
      image: '🔬',
      technologies: ['Clinical Trials', 'FDA Approval', 'Safety Assessment'],
      results: [
        'FDA approval thành công',
        'Giảm 40% kháng thuốc',
        'Patent được cấp'
      ],
      rating: 4.8,
      reviews: 234
    },
    {
      id: 4,
      title: 'Tài liệu giáo dục bệnh nhân đa ngôn ngữ',
      category: 'education',
      client: 'Novartis International',
      year: '2023',
      location: 'Toàn cầu',
      description: 'Phát triển tài liệu giáo dục bệnh nhân về bệnh tim mạch bằng 8 ngôn ngữ khác nhau.',
      image: '📚',
      technologies: ['Multilingual Content', 'Patient Education', 'Cultural Adaptation'],
      results: [
        '8 ngôn ngữ',
        '1M+ bệnh nhân tiếp cận',
        '98% hiểu biết tăng'
      ],
      rating: 4.9,
      reviews: 189
    },
    {
      id: 5,
      title: 'Tư vấn dược phẩm cho Bệnh viện Bạch Mai',
      category: 'clinical',
      client: 'Bệnh viện Bạch Mai',
      year: '2023',
      location: 'Hà Nội, Việt Nam',
      description: 'Tư vấn và đánh giá tương tác thuốc cho bệnh nhân nội trú, đảm bảo an toàn dược phẩm.',
      image: '🏥',
      technologies: ['Drug Interaction', 'Clinical Pharmacy', 'Patient Safety'],
      results: [
        'Giảm 60% tương tác thuốc',
        'Tăng 80% tuân thủ điều trị',
        'Tiết kiệm 25% chi phí'
      ],
      rating: 4.7,
      reviews: 67
    },
    {
      id: 6,
      title: 'Nội dung y tế cho Merck KGaA',
      category: 'content',
      client: 'Merck KGaA',
      year: '2023',
      location: 'Đức',
      description: 'Viết nội dung y tế chuyên sâu về ung thư cho website Merck, bao gồm thông tin thuốc và nghiên cứu.',
      image: '🎯',
      technologies: ['Medical Writing', 'Cancer Research', 'Regulatory Content'],
      results: [
        '200+ bài viết chuyên sâu',
        'Top 1 Google search',
        'Được FDA review'
      ],
      rating: 4.8,
      reviews: 123
    }
  ]

  const stats = [
    { number: '500+', label: 'Dự án hoàn thành' },
    { number: '50+', label: 'Quốc gia phục vụ' },
    { number: '15+', label: 'Năm kinh nghiệm' },
    { number: '99%', label: 'Khách hàng hài lòng' }
  ]

  const testimonials = [
    {
      name: 'Dr. Sarah Johnson',
      position: 'Clinical Pharmacist',
      company: 'Memorial Hospital, USA',
              content: 'DượcSĩThư đã giúp chúng tôi phát triển hướng dẫn điều trị chuyên nghiệp, đảm bảo an toàn cho bệnh nhân.',
      rating: 5,
      avatar: 'SJ'
    },
    {
      name: 'Prof. Michael Chen',
      position: 'Research Director',
      company: 'Roche Pharmaceuticals',
              content: 'Đội ngũ chuyên gia của DượcSĩThư có kiến thức sâu rộng về dược phẩm và khả năng viết nội dung xuất sắc.',
      rating: 5,
      avatar: 'MC'
    },
    {
      name: 'Dr. Elena Rodriguez',
      position: 'Medical Content Manager',
      company: 'Novartis International',
      content: 'Họ đã tạo ra nội dung giáo dục bệnh nhân chất lượng cao, phù hợp với văn hóa địa phương.',
      rating: 5,
      avatar: 'ER'
    }
  ]

  const filteredProjects = activeTab === 'all' 
    ? portfolioProjects 
    : portfolioProjects.filter(project => project.category === activeTab)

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
          <Badge className="mb-6 glass-badge font-medium px-4 py-2 text-sm text-white">
            🌍 Portfolio toàn cầu
          </Badge>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
            Dự án đã thực hiện
            <span className="block gradient-text">
              trên toàn thế giới
            </span>
          </h1>
          <p className="text-xl mb-8 text-white/90 leading-relaxed max-w-3xl mx-auto">
            Khám phá các dự án dược phẩm lâm sàng và viết nội dung y tế chuyên nghiệp 
            mà chúng tôi đã thực hiện cho khách hàng toàn cầu.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-white/80 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 mb-6">
              Dự án nổi bật
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              Từ tư vấn dược phẩm lâm sàng đến viết nội dung y tế, 
              chúng tôi đã thực hiện hàng trăm dự án thành công trên toàn thế giới.
            </p>
          </div>

          {/* Category Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-12">
            <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 bg-neutral-100 p-1 rounded-xl">
              {portfolioCategories.map((category) => (
                <TabsTrigger
                  key={category.value}
                  value={category.value}
                  className="data-[state=active]:bg-white data-[state=active]:text-[#3B82F6]"
                >
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="group hover:shadow-xl transition-all duration-500 border-0 glass-card hover:-translate-y-2">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-4xl">{project.image}</div>
                    <Badge variant="outline" className="text-xs">
                      {project.year}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-neutral-900 group-hover:text-[#3B82F6] transition-colors">
                    <Link href={`/portfolio/${project.slug}`} className="hover:underline">
                      {project.title}
                    </Link>
                  </CardTitle>
                  <div className="flex items-center gap-2 text-sm text-neutral-600">
                    <Globe className="h-4 w-4" />
                    {project.location}
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-neutral-600 leading-relaxed mb-4">
                    {project.description}
                  </CardDescription>
                  
                  {/* Technologies */}
                  <div className="mb-4">
                    <div className="text-sm font-medium text-neutral-900 mb-2">Công nghệ & Tiêu chuẩn:</div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Results */}
                  <div className="mb-4">
                    <div className="text-sm font-medium text-neutral-900 mb-2">Kết quả đạt được:</div>
                    <ul className="space-y-1">
                      {project.results.map((result, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-neutral-600">
                          <CheckCircle className="h-3 w-3 text-cyan-500" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < Math.floor(project.rating)
                                ? 'text-cyan-500 fill-current'
                                : 'text-neutral-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-neutral-600">
                        {project.rating} ({project.reviews} đánh giá)
                      </span>
                    </div>
                    <Button variant="ghost" size="sm" className="text-[#3B82F6] hover:text-[#2563EB]" asChild>
                      <Link href={`/portfolio/${project.slug}`}>
                        Chi tiết
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 glass-badge font-medium px-4 py-2 text-sm">
              💬 Đánh giá từ khách hàng
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 mb-6">
              Khách hàng nói gì về chúng tôi
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto">
              Những phản hồi từ các chuyên gia y tế và công ty dược phẩm hàng đầu thế giới.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="glass-card shadow-modern">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-[#3B82F6] text-white">
                        {testimonial.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-neutral-900">{testimonial.name}</div>
                      <div className="text-sm text-neutral-600">{testimonial.position}</div>
                      <div className="text-sm text-[#3B82F6]">{testimonial.company}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < testimonial.rating
                            ? 'text-cyan-500 fill-current'
                            : 'text-neutral-300'
                        }`}
                      />
                    ))}
                  </div>
                  
                  <p className="text-neutral-600 leading-relaxed italic">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="glass-card shadow-modern max-w-4xl mx-auto">
            <CardContent className="p-12">
              <div className="text-4xl mb-6">🚀</div>
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
                Sẵn sàng hợp tác toàn cầu?
              </h2>
              <p className="text-lg text-neutral-600 mb-8 max-w-2xl mx-auto">
                Hãy để chúng tôi giúp bạn kết nối khoa học với truyền thông y tế. 
                Cùng nhau tạo ra những dự án xuất sắc cho thị trường y tế toàn cầu.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-[#3B82F6] hover:bg-[#2563EB] text-white">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  Liên hệ ngay
                </Button>
                <Button size="lg" variant="outline" className="border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white">
                  <FileText className="mr-2 h-5 w-5" />
                  Tải portfolio PDF
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
