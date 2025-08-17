import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { 
  Award, Users, Shield, Heart, Target, Zap, ArrowRight,
  TrendingUp, Globe, CheckCircle, Star, Building, MapPin
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: 'Khoa học',
      description: 'Dựa trên bằng chứng khoa học và tiêu chuẩn quốc tế cao nhất'
    },
    {
      icon: Heart,
      title: 'Tin cậy',
      description: 'Đặt sức khỏe và sự hài lòng của khách hàng toàn cầu lên hàng đầu'
    },
    {
      icon: Target,
      title: 'Chuyên nghiệp',
      description: 'Đội ngũ dược sĩ lâm sàng giàu kinh nghiệm và được đào tạo bài bản'
    },
    {
      icon: Zap,
      title: 'Toàn cầu',
      description: 'Phục vụ thị trường y tế quốc tế với nội dung đa ngôn ngữ'
    }
  ]

  const milestones = [
    {
      year: '2009',
      title: 'Thành lập',
      description: 'Bắt đầu hành trình từ dược sĩ lâm sàng đến nhà viết nội dung y tế'
    },
    {
      year: '2015',
      title: 'Mở rộng',
      description: 'Phát triển dịch vụ tư vấn dược phẩm cho thị trường quốc tế'
    },
    {
      year: '2020',
      title: 'Chứng nhận',
      description: 'Đạt chứng nhận ISO 9001:2015 và FDA về quản lý chất lượng'
    },
    {
      year: '2024',
      title: 'Toàn cầu',
      description: 'Phục vụ hơn 50 quốc gia với 500+ dự án hoàn thành'
    }
  ]

  const team = [
    {
      name: 'TS. Nguyễn Văn A',
      position: 'Giám đốc & Dược sĩ lâm sàng trưởng',
      experience: '15+ năm kinh nghiệm',
      description: 'Chuyên gia hàng đầu về dược lý học lâm sàng và viết nội dung y tế',
      image: '👨‍⚕️',
      achievements: ['Tiến sĩ Dược học', 'Chứng chỉ FDA', 'Chuyên gia viết nội dung y tế quốc tế']
    },
    {
      name: 'DS. Trần Thị B',
      position: 'Phó giám đốc & Chuyên gia nội dung',
      experience: '12+ năm kinh nghiệm',
      description: 'Chuyên gia về quản lý chất lượng và viết nội dung y tế đa ngôn ngữ',
      image: '👩‍⚕️',
      achievements: ['Thạc sĩ Dược học', 'Chứng chỉ GMP', 'Chuyên gia SEO y tế']
    },
    {
      name: 'DS. Lê Văn C',
      position: 'Trưởng phòng tư vấn quốc tế',
      experience: '10+ năm kinh nghiệm',
      description: 'Chuyên gia tư vấn dược phẩm cho thị trường toàn cầu',
      image: '👨‍💼',
      achievements: ['Dược sĩ đại học', 'Chứng chỉ Tư vấn thuốc', 'Thông thạo 5 ngôn ngữ']
    },
    {
      name: 'DS. Phạm Thị D',
      position: 'Trưởng phòng phát triển toàn cầu',
      experience: '8+ năm kinh nghiệm',
      description: 'Chuyên gia phát triển thị trường y tế quốc tế',
      image: '👩‍💼',
      achievements: ['Dược sĩ đại học', 'MBA', 'Chuyên gia Marketing Y tế toàn cầu']
    }
  ]

  const achievements = [
    {
      year: '2024',
      title: 'Top 10 Nhà thuốc uy tín',
      description: 'Được bình chọn trong Top 10 nhà thuốc uy tín nhất TP.HCM',
      progress: 100
    },
    {
      year: '2023',
      title: 'Chứng nhận ISO 9001:2015',
      description: 'Đạt chứng nhận quản lý chất lượng quốc tế',
      progress: 100
    },
    {
      year: '2022',
      title: 'Giải thưởng Doanh nghiệp tiêu biểu',
      description: 'Vinh danh doanh nghiệp y tế tiêu biểu của năm',
      progress: 100
    },
    {
      year: '2021',
      title: 'Mở rộng 15 chi nhánh',
      description: 'Phát triển mạng lưới phân phối rộng khắp',
      progress: 100
    }
  ]

  const companyStats = [
    { label: 'Năm thành lập', value: '2008', growth: '+16 năm' },
    { label: 'Nhân viên', value: '150+', growth: '+25% năm qua' },
    { label: 'Chi nhánh', value: '20', growth: '+5 chi nhánh mới' },
    { label: 'Doanh thu', value: '50 tỷ', growth: '+30% năm qua' }
  ]

  const certifications = [
    { name: 'Bộ Y tế', code: 'GPP-2024-001' },
    { name: 'ISO 9001:2015', code: 'QMS-2024-VN' },
    { name: 'GMP Certified', code: 'GMP-VN-2024' },
    { name: 'FDA Approved', code: 'FDA-2024-PH' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">
              🏥 Về PharmaWeb
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Hành trình 15 năm{' '}
              <span className="text-secondary-300">chăm sóc sức khỏe</span>
            </h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto leading-relaxed">
              Từ một cửa hàng nhỏ, chúng tôi đã phát triển thành một trong những 
              nhà cung cấp dược phẩm uy tín nhất, luôn đặt sức khỏe cộng đồng lên hàng đầu.
            </p>
          </div>
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="py-16 bg-white -mt-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {companyStats.map((stat, index) => (
              <Card key={index} className="text-center border-0 shadow-md hover:shadow-lg transition-shadow glass-card">
                <CardContent className="p-6">
                  <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-medium mb-1">
                    {stat.label}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {stat.growth}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Câu chuyện của chúng tôi
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  PharmaWeb được thành lập vào năm 2008 với sứ mệnh mang đến 
                  dịch vụ dược phẩm chất lượng cao và dễ tiếp cận cho mọi người.
                </p>
                <p>
                  Khởi đầu từ một cửa hàng nhỏ, chúng tôi đã không ngừng học hỏi, 
                  cải tiến và mở rộng để phục vụ ngày càng nhiều khách hàng tốt hơn.
                </p>
                <p>
                  Ngày nay, với đội ngũ dược sĩ chuyên nghiệp và hệ thống quản lý 
                  hiện đại, chúng tôi tự hào là đối tác tin cậy trong việc 
                  chăm sóc sức khỏe của hàng nghìn gia đình.
                </p>
              </div>
              <div className="mt-8 flex gap-4">
                <Button size="lg" asChild>
                  <Link href="/about/team">
                    Xem đội ngũ
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/contact">
                    Liên hệ với chúng tôi
                  </Link>
                </Button>
              </div>
            </div>
            <div>
              <Card className="border-0 shadow-xl glass-card">
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="text-6xl mb-6">🏥</div>
                    <CardTitle className="text-2xl font-bold text-gray-900 mb-4">
                      Sứ mệnh của chúng tôi
                    </CardTitle>
                    <CardDescription className="text-lg leading-relaxed">
                      &ldquo;Mang đến sức khỏe và hạnh phúc cho mọi gia đình thông qua 
                      dịch vụ dược phẩm chất lượng cao, an toàn và tin cậy.&rdquo;
                    </CardDescription>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Giá trị cốt lõi
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Những giá trị này định hướng mọi hoạt động và quyết định của chúng tôi
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 border-0 glass-card">
                <CardHeader className="pb-4">
                  <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    {value.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Hành trình phát triển
            </h2>
            <p className="text-lg text-gray-600">
              Những cột mốc quan trọng trong quá trình phát triển của PharmaWeb
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary-200"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="border-0 shadow-md glass-card">
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <Badge variant="default" className="text-lg px-3 py-1">
                            {milestone.year}
                          </Badge>
                          <CardTitle className="text-xl font-bold text-gray-900">
                            {milestone.title}
                          </CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-gray-600">
                          {milestone.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="relative z-10 flex items-center justify-center w-12 h-12 bg-primary-600 rounded-full mx-auto">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Đội ngũ chuyên gia
            </h2>
            <p className="text-lg text-gray-600">
              Những chuyên gia dược phẩm giàu kinh nghiệm và tận tâm
            </p>
          </div>
          
          <Tabs defaultValue="leadership" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="leadership">Ban lãnh đạo</TabsTrigger>
              <TabsTrigger value="achievements">Thành tựu</TabsTrigger>
            </TabsList>
            
            <TabsContent value="leadership">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {team.map((member, index) => (
                  <Card key={index} className="hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50 glass-card">
                    <CardHeader className="text-center pb-4">
                      <div className="text-5xl mb-4">
                        {member.image}
                      </div>
                      <CardTitle className="text-lg font-bold text-gray-900">
                        {member.name}
                      </CardTitle>
                      <CardDescription className="text-primary-600 font-medium">
                        {member.position}
                      </CardDescription>
                      <Badge variant="outline" className="w-fit mx-auto">
                        {member.experience}
                      </Badge>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-gray-600 text-sm">
                        {member.description}
                      </p>
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-gray-900">Chứng chỉ & Thành tựu:</p>
                        {member.achievements.map((achievement, i) => (
                          <Badge key={i} variant="secondary" className="text-xs mr-1 mb-1">
                            {achievement}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="achievements">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {achievements.map((achievement, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow border-0 glass-card">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <Badge variant="default" className="w-fit">
                          {achievement.year}
                        </Badge>
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      </div>
                      <CardTitle className="text-lg font-bold text-gray-900">
                        {achievement.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        {achievement.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Tiến độ</span>
                          <span className="font-medium">{achievement.progress}%</span>
                        </div>
                        <Progress value={achievement.progress} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Chứng nhận & Giấy phép
            </h2>
            <p className="text-lg text-gray-600">
              Được công nhận bởi các tổ chức uy tín trong và ngoài nước
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-all duration-300 border-0 glass-card">
                <CardContent className="p-6">
                  <div className="mb-3">
                    <Award className="h-12 w-12 text-primary-600 mx-auto" />
                  </div>
                  <div className="font-semibold text-gray-900 mb-1">
                    {cert.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {cert.code}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Trở thành đối tác của chúng tôi
          </h2>
          <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
            Cùng chúng tôi xây dựng một cộng đồng chăm sóc sức khỏe 
            bền vững và hiệu quả cho tương lai.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-primary-600 hover:bg-gray-100"
              asChild
            >
              <Link href="/contact">
                Liên hệ hợp tác
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-primary-600"
              asChild
            >
              <Link href="/products">
                Xem sản phẩm
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
