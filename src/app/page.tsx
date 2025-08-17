import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { 
  Pill, Shield, Clock, Users, ArrowRight, CheckCircle, 
  Star, Award, Truck, HeadphonesIcon, Phone, Mail,
  MapPin, Calendar
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function Home() {
  const features = [
    {
      icon: Shield,
      title: 'Chất lượng đảm bảo',
      description: 'Tất cả sản phẩm đều được kiểm định nghiêm ngặt theo tiêu chuẩn quốc tế'
    },
    {
      icon: Clock,
      title: 'Giao hàng nhanh chóng',
      description: 'Cam kết giao hàng trong 24h tại khu vực nội thành'
    },
    {
      icon: Users,
      title: 'Hỗ trợ 24/7',
      description: 'Đội ngũ chuyên gia sẵn sàng tư vấn mọi lúc mọi nơi'
    }
  ]

  const stats = [
    { number: '10,000+', label: 'Khách hàng tin tưởng' },
    { number: '500+', label: 'Sản phẩm dược phẩm' },
    { number: '15+', label: 'Năm kinh nghiệm' },
    { number: '99%', label: 'Mức độ hài lòng' }
  ]

  const services = [
    'Tư vấn dược phẩm chuyên nghiệp',
    'Kiểm tra tương tác thuốc',
    'Giao hàng tận nơi',
    'Hỗ trợ khách hàng 24/7',
    'Bảo quản thuốc đúng cách',
    'Theo dõi đơn hàng realtime'
  ]

  const testimonials = [
    {
      name: 'Chị Nguyễn Thị Lan',
      role: 'Khách hàng thân thiết',
      content: 'Tôi đã sử dụng dịch vụ của PharmaWeb được 3 năm. Chất lượng sản phẩm luôn đảm bảo, đội ngũ tư vấn rất chuyên nghiệp.',
      rating: 5,
      avatar: 'NL'
    },
    {
      name: 'Anh Trần Văn Minh',
      role: 'Bệnh nhân tiểu đường',
      content: 'Dịch vụ giao hàng nhanh chóng, thuốc luôn đầy đủ. Đặc biệt là có tư vấn về cách sử dụng thuốc rất chi tiết.',
      rating: 5,
      avatar: 'TM'
    },
    {
      name: 'Bà Lê Thị Hoa',
      role: 'Khách hàng VIP',
      content: 'So với các nhà thuốc khác, PharmaWeb có giá cả hợp lý nhất và dịch vụ chăm sóc khách hàng tuyệt vời.',
      rating: 5,
      avatar: 'LH'
    }
  ]

  const productCategories = [
    {
      name: 'Thuốc kê đơn',
      count: '150+ sản phẩm',
      icon: '💊',
      description: 'Thuốc điều trị theo đơn bác sĩ'
    },
    {
      name: 'Thuốc không kê đơn',
      count: '200+ sản phẩm', 
      icon: '🏥',
      description: 'Thuốc bán tự do an toàn'
    },
    {
      name: 'Thực phẩm chức năng',
      count: '100+ sản phẩm',
      icon: '🌿',
      description: 'Bổ sung dinh dưỡng tự nhiên'
    },
    {
      name: 'Chăm sóc sắc đẹp',
      count: '50+ sản phẩm',
      icon: '✨',
      description: 'Mỹ phẩm và chăm sóc da'
    }
  ]

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* DượcSĩThư Hero Section */}
      <section className="relative overflow-hidden gradient-hero py-20 lg:py-32 transition-colors duration-700">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
                Kết nối khoa học và{' '}truyền thông y tế
              </h1>
              <p className="text-xl mb-8 text-white/90 leading-relaxed max-w-lg">
                Dịch vụ dược phẩm lâm sàng chuyên nghiệp và viết nội dung y tế dựa trên bằng chứng 
                cho thị trường y tế toàn cầu. Chúng tôi kết nối khoa học với truyền thông.
              </p>
              
              {/* Hero Stats */}
              <div className="flex flex-wrap gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">500+</div>
                  <div className="text-white/80 text-sm">Dự án hoàn thành</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">50+</div>
                  <div className="text-white/80 text-sm">Quốc gia phục vụ</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">15+</div>
                  <div className="text-white/80 text-sm">Năm kinh nghiệm</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-white text-[#3B82F6] hover:bg-white/90 font-semibold shadow-lg group"
                  asChild
                >
                  <Link href="/products">
                    Khám phá dịch vụ
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="button-glass border-white/30 text-white hover:text-white font-semibold backdrop-blur-sm"
                  asChild
                >
                  <Link href="/about">
                    Xem portfolio
                  </Link>
                </Button>
              </div>
            </div>

            {/* Hero Image/Card */}
            <div className="relative animate-slide-up">
              {/* Floating cards */}
              <div className="relative">
                <Card className="glass-card shadow-modern float-2d card-hover">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-success-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Số 1</div>
                        <div className="text-sm text-gray-600">Nhà cung cấp Y tế</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Appointment card */}
                <Card className="glass-card shadow-modern absolute top-20 right-0 float-2d card-hover" style={{animationDelay: '1s'}}>
                  <CardContent className="p-4">
                    <div className="text-sm font-medium text-gray-900 mb-2">Cuộc hẹn hôm nay</div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
                        <Users className="w-4 h-4 text-white" />
                      </div>
                      <div className="text-xs text-gray-600">10:30 - BS. Nguyễn</div>
                    </div>
                  </CardContent>
                </Card>

                {/* Patient satisfaction */}
                <Card className="glass-card shadow-modern absolute -bottom-4 -left-4 float-2d card-hover" style={{animationDelay: '2s'}}>
                  <CardContent className="p-4">
                    <div className="text-lg font-bold text-success-600 mb-1">99%</div>
                    <div className="text-xs text-gray-600">Hài lòng</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 glass-section transition-colors duration-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 glass-badge font-medium px-4 py-2 text-sm">
              🌍 Dịch vụ của chúng tôi
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 mb-6">
              Dịch vụ chuyên nghiệp
              <br />
              <span className="text-[#3B82F6]">cho thị trường y tế toàn cầu</span>
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Chúng tôi cung cấp dịch vụ dược phẩm lâm sàng và viết nội dung y tế chuyên nghiệp, 
              kết nối khoa học với truyền thông cho thị trường y tế toàn cầu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                name: 'Dược phẩm lâm sàng',
                icon: '💊',
                color: 'bg-[#3B82F6]',
                projects: '200+',
                description: 'Tư vấn thuốc và đánh giá tương tác dược phẩm'
              },
              {
                name: 'Viết nội dung y tế',
                icon: '✍️',
                color: 'bg-cyan-500',
                projects: '150+',
                description: 'Nội dung y tế dựa trên bằng chứng khoa học'
              },
              {
                name: 'Tài liệu lâm sàng',
                icon: '📋',
                color: 'bg-cyan-500',
                projects: '100+',
                description: 'Hướng dẫn điều trị và tài liệu y tế'
              },
              {
                name: 'Giáo dục bệnh nhân',
                icon: '📚',
                color: 'bg-[#8B5CF6]',
                projects: '80+',
                description: 'Tài liệu giáo dục bệnh nhân đa ngôn ngữ'
              },
              {
                name: 'Nghiên cứu dược phẩm',
                icon: '🔬',
                color: 'bg-[#EF4444]',
                projects: '50+',
                description: 'Nghiên cứu và phát triển dược phẩm mới'
              },
              {
                name: 'Tư vấn quốc tế',
                icon: '🌐',
                color: 'bg-[#06B6D4]',
                projects: '120+',
                description: 'Tư vấn dược phẩm cho thị trường quốc tế'
              }
            ].map((service, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-500 border-0 glass-card hover:-translate-y-2"
              >
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform`}>
                      {service.icon}
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold text-neutral-900 group-hover:text-[#3B82F6] transition-colors">
                        {service.name}
                      </CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {service.projects} dự án
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <CardDescription className="text-neutral-600 leading-relaxed mb-4">
                    {service.description}
                  </CardDescription>
                  <Button variant="ghost" className="text-primary-600 hover:text-primary-700 p-0 h-auto">
                    Tìm hiểu thêm →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Card className="inline-block glass-card shadow-modern">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">🌍</div>
                  <div>
                    <div className="text-lg font-bold text-neutral-900">Sẵn sàng hợp tác toàn cầu!</div>
                    <p className="text-neutral-600 mt-1">Hãy kết nối khoa học với truyền thông</p>
                  </div>
                  <Button className="ml-4 bg-[#3B82F6] hover:bg-[#2563EB]">
                    Liên hệ ngay
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 transition-colors duration-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tại sao chọn chúng tôi?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Chúng tôi cam kết mang đến trải nghiệm tốt nhất cho khách hàng 
              với các giá trị cốt lõi sau
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-all duration-300 animate-bounce-in border-0 glass-card"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader className="pb-4">
                  <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Doctors Section */}
      <section className="py-20 bg-white transition-colors duration-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 glass-badge font-medium px-4 py-2 text-sm">
              👨‍⚕️ Đội ngũ chuyên gia
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 mb-6">
              Introduce You to
              <br />
              <span className="text-primary-500">Our Experts</span>
            </h2>
            <p className="text-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Đội ngũ bác sĩ chuyên khoa giàu kinh nghiệm, tận tâm với nghề và luôn cập nhật 
              những tiến bộ mới nhất trong y học.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Dr. Sarah Johnson, MD',
                specialty: 'Tim mạch',
                experience: '15+ năm',
                avatar: '👩‍⚕️',
                rating: 4.9,
                reviews: 158,
                education: 'Harvard Medical School'
              },
              {
                name: 'Dr. Michael Chen, MD',
                specialty: 'Thần kinh',
                experience: '12+ năm',
                avatar: '👨‍⚕️',
                rating: 4.8,
                reviews: 142,
                education: 'Johns Hopkins University'
              },
              {
                name: 'Dr. Emily Rodriguez, MD',
                specialty: 'Nhi khoa',
                experience: '10+ năm',
                avatar: '👩‍⚕️',
                rating: 5.0,
                reviews: 203,
                education: 'Stanford Medical School'
              }
            ].map((doctor, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-500 border-0 glass-card hover:-translate-y-2"
              >
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform">
                      {doctor.avatar}
                    </div>
                    <CardTitle className="text-xl font-bold text-neutral-900 mb-2">
                      {doctor.name}
                    </CardTitle>
                    <Badge className="mb-2">
                      {doctor.specialty}
                    </Badge>
                    <p className="text-sm text-neutral-600">{doctor.education}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-neutral-600">Kinh nghiệm:</span>
                      <Badge variant="outline">{doctor.experience}</Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-neutral-600">Đánh giá:</span>
                      <div className="flex items-center gap-1">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-4 h-4 ${i < Math.floor(doctor.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                        <span className="text-sm text-neutral-600 ml-1">
                          {doctor.rating} ({doctor.reviews})
                        </span>
                      </div>
                    </div>

                    <Separator />
                    
                    <div className="flex gap-2">
                      <Button className="flex-1" size="sm">
                        Đặt lịch khám
                      </Button>
                      <Button variant="outline" size="sm">
                        Xem hồ sơ
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Xem tất cả bác sĩ
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 gradient-secondary text-white transition-colors duration-700 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white drop-shadow-lg">
              Chăm sóc tận tâm,{' '}
              <span className="text-secondary-200 drop-shadow-lg">Kết quả xuất sắc</span>
            </h2>
            <p className="text-lg text-white drop-shadow-md max-w-2xl mx-auto">
              Những con số chứng minh chất lượng dịch vụ và sự tin tưởng của bệnh nhân
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '99%', label: 'Tỷ lệ hài lòng' },
              { number: '5,000+', label: 'Bệnh nhân đã khám' },
              { number: '20+', label: 'Năm kinh nghiệm' },
              { number: '10+', label: 'Chuyên khoa' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold mb-2 text-white drop-shadow-lg">
                  {stat.number}
                </div>
                <div className="text-white font-medium drop-shadow-md">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Booking Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50 transition-colors duration-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in">
              <Badge className="mb-6 glass-badge font-medium px-4 py-2 text-sm text-[#3B82F6]">
                📅 Đặt lịch khám
              </Badge>
              <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 mb-6">
                ĐẶT LỊCH
                <br />
                <span className="text-primary-500">Khám bệnh</span>
              </h2>
              <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
                Đặt lịch khám với bác sĩ chuyên khoa hàng đầu. Chúng tôi cam kết 
                cung cấp dịch vụ y tế chất lượng cao với thời gian phục vụ linh hoạt.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-card">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary-600" />
                  </div>
                                     <div>
                     <div className="font-semibold text-neutral-900">Hotline</div>
                     <div className="text-neutral-600">0123 456 789</div>
                   </div>
                 </div>
                 <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-card">
                   <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                     <Mail className="w-6 h-6 text-primary-600" />
                   </div>
                   <div>
                     <div className="font-semibold text-neutral-900">Email</div>
                     <div className="text-neutral-600">info@prohealth.com</div>
                   </div>
                 </div>
                 <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-card">
                   <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                     <MapPin className="w-6 h-6 text-primary-600" />
                   </div>
                   <div>
                     <div className="font-semibold text-neutral-900">Địa chỉ</div>
                     <div className="text-neutral-600">123 Đường ABC, Quận 1, TP.HCM</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Appointment Form */}
            <div className="relative animate-slide-up">
              <Card className="glass-card shadow-modern border-0">
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Calendar className="w-10 h-10 text-white" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-neutral-900 mb-2">
                      Đặt lịch khám bệnh
                    </CardTitle>
                    <CardDescription className="text-neutral-600">
                      Điền thông tin để đặt lịch khám với bác sĩ chuyên khoa
                    </CardDescription>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-sm font-medium text-neutral-700">Họ và tên *</Label>
                        <Input id="name" placeholder="Nhập họ và tên đầy đủ" className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-sm font-medium text-neutral-700">Số điện thoại *</Label>
                        <Input id="phone" placeholder="0123 456 789" className="mt-1" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email" className="text-sm font-medium text-neutral-700">Email</Label>
                        <Input id="email" type="email" placeholder="email@example.com" className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="age" className="text-sm font-medium text-neutral-700">Tuổi</Label>
                        <Input id="age" type="number" placeholder="25" className="mt-1" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="department" className="text-sm font-medium text-neutral-700">Chuyên khoa *</Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Chọn chuyên khoa" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cardiology">Tim mạch</SelectItem>
                          <SelectItem value="neurology">Thần kinh</SelectItem>
                          <SelectItem value="pediatrics">Nhi khoa</SelectItem>
                          <SelectItem value="orthopedics">Chấn thương</SelectItem>
                          <SelectItem value="dermatology">Da liễu</SelectItem>
                          <SelectItem value="ophthalmology">Mắt</SelectItem>
                          <SelectItem value="general">Khám tổng quát</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="date" className="text-sm font-medium text-neutral-700">Ngày khám *</Label>
                        <Input id="date" type="date" className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="time" className="text-sm font-medium text-neutral-700">Giờ khám *</Label>
                        <Select>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Chọn giờ" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="08:00">08:00</SelectItem>
                            <SelectItem value="09:00">09:00</SelectItem>
                            <SelectItem value="10:00">10:00</SelectItem>
                            <SelectItem value="11:00">11:00</SelectItem>
                            <SelectItem value="14:00">14:00</SelectItem>
                            <SelectItem value="15:00">15:00</SelectItem>
                            <SelectItem value="16:00">16:00</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="symptoms" className="text-sm font-medium text-neutral-700">Triệu chứng</Label>
                      <Textarea 
                        id="symptoms" 
                        placeholder="Mô tả triệu chứng hoặc lý do khám bệnh"
                        rows={3}
                        className="mt-1"
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox id="terms" />
                      <Label htmlFor="terms" className="text-sm text-neutral-600">
                        Tôi đồng ý với <a href="#" className="text-primary-600 hover:underline">điều khoản sử dụng</a>
                      </Label>
                    </div>

                    <Button className="w-full gradient-primary text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-12 text-lg font-semibold">
                      Đặt lịch khám ngay
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition Section */}
      <section className="py-20 bg-white transition-colors duration-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 glass-badge font-medium px-4 py-2 text-sm">
              🏆 Thành tựu & Giải thưởng
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Awards & Recognition
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Những giải thưởng và chứng nhận chất lượng quốc tế chứng minh 
              cam kết của chúng tôi trong việc cung cấp dịch vụ y tế xuất sắc.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'Healthgrades National Best Hospital',
                icon: '🏆',
                description: 'Giải thưởng bệnh viện tốt nhất quốc gia về chất lượng lâm sàng và an toàn bệnh nhân',
                year: '2023'
              },
              {
                title: 'Joint Commission Accreditation',
                icon: '⭐',
                description: 'Chứng nhận chất lượng quốc tế về tiêu chuẩn chăm sóc sức khỏe và an toàn',
                year: '2023'
              },
              {
                title: 'Patient Safety Excellence Award',
                icon: '🛡️',
                description: 'Giải thưởng xuất sắc về an toàn bệnh nhân và phòng ngừa lỗi y khoa',
                year: '2022'
              }
            ].map((award, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-500 border-0 glass-card hover:-translate-y-2 text-center"
              >
                <CardContent className="p-8">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center text-3xl mx-auto mb-6 group-hover:scale-110 transition-transform shadow-lg">
                    {award.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900 mb-3">
                    {award.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed mb-4">
                    {award.description}
                  </CardDescription>
                  <Badge variant="outline" className="text-primary-600 border-primary-200">
                    {award.year}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Some Reviews Section */}
          <div className="text-center mb-16">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
              Một số đánh giá
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: 'Sarah Johnson',
                  avatar: 'SJ',
                  rating: 5,
                  review: 'Dịch vụ tuyệt vời! Bác sĩ rất tận tâm và chuyên nghiệp.'
                },
                {
                  name: 'Michael Chen',
                  avatar: 'MC',
                  rating: 5,
                  review: 'Cơ sở vật chất hiện đại, đội ngũ y tế có trình độ cao.'
                },
                {
                  name: 'Emily Rodriguez',
                  avatar: 'ER',
                  rating: 5,
                  review: 'Rất hài lòng với chất lượng dịch vụ và sự quan tâm của nhân viên.'
                }
              ].map((review, index) => (
                <Card key={index} className="border-0 glass-card">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary-100 text-primary-700 font-semibold">
                          {review.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold text-gray-900">{review.name}</div>
                        <div className="flex items-center gap-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm italic">
                      &ldquo;{review.review}&rdquo;
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Latest Update Section */}
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
              Cập nhật mới nhất
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Tầm quan trọng của tầm soát ung thư định kỳ',
                  image: '👩‍⚕️',
                  date: '24 tháng 8, 2023',
                  excerpt: 'Phát hiện sớm cứu sống. Tìm hiểu về hướng dẫn tầm soát mới nhất.'
                },
                {
                  title: 'Tháng nâng cao nhận thức về sức khỏe tâm thần',
                  image: '🧠',
                  date: '20 tháng 8, 2023',
                  excerpt: 'Hỗ trợ sức khỏe tâm thần rất quan trọng cho sức khỏe tổng thể.'
                },
                {
                  title: 'Khai trương khoa Nhi mới',
                  image: '👶',
                  date: '15 tháng 8, 2023',
                  excerpt: 'Cơ sở vật chất hiện đại cho những bệnh nhân nhỏ tuổi nhất.'
                }
              ].map((article, index) => (
                <Card key={index} className="border-0 glass-card group hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-4">{article.image}</div>
                    <CardTitle className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                      {article.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 mb-3">
                      {article.excerpt}
                    </CardDescription>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{article.date}</span>
                      <Button variant="ghost" size="sm" className="text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-md">
                        Tìm hiểu thêm →
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 gradient-hero text-white relative overflow-hidden transition-colors duration-700">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-6 glass-badge font-medium px-4 py-2 text-sm text-white">
              💪 Đừng để sức khỏe của bạn bị bỏ quên!
            </Badge>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Sức khỏe của bạn là
              <br />
              <span className="text-secondary-200">Ưu tiên hàng đầu</span>
            </h2>
            <p className="text-xl mb-8 text-white/90 leading-relaxed max-w-3xl mx-auto">
              Chúng tôi cam kết cung cấp dịch vụ y tế chất lượng cao nhất với đội ngũ 
              chuyên gia giàu kinh nghiệm và công nghệ hiện đại.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <Button
                size="lg"
                className="bg-white text-primary-600 hover:bg-white/90 font-semibold shadow-lg group h-14 px-8 text-lg"
                asChild
              >
                <Link href="/contact">
                  Đặt lịch khám ngay
                  <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="button-glass border-white/30 text-white hover:text-white font-semibold backdrop-blur-sm h-14 px-8 text-lg"
                asChild
              >
                <Link href="/about">
                  Tìm hiểu thêm
                </Link>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">99%</div>
                <div className="text-white/80 text-sm">Hài lòng</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">24/7</div>
                <div className="text-white/80 text-sm">Hỗ trợ</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">50+</div>
                <div className="text-white/80 text-sm">Bác sĩ</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">10+</div>
                <div className="text-white/80 text-sm">Chuyên khoa</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
