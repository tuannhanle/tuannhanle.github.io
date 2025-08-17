import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Clock, Users, Award, Shield, FileText, Phone, Mail, MapPin, ArrowRight, Star, Calendar, Globe, Target, TrendingUp, Video, MessageSquare, UserCheck, Clock3 } from "lucide-react"
import Link from "next/link"

export default function ConsultationPage() {
  const consultationTypes = [
    {
      title: "Tư vấn dược phẩm lâm sàng",
      description: "Tư vấn về thuốc, tương tác thuốc và phác đồ điều trị",
      duration: "30-60 phút",
      price: "Miễn phí",
      features: [
        "Đánh giá phác đồ điều trị",
        "Phân tích tương tác thuốc",
        "Tư vấn liều lượng",
        "Theo dõi tác dụng phụ"
      ],
      icon: FileText
    },
    {
      title: "Tư vấn nội dung y tế",
      description: "Tư vấn về viết nội dung y tế và truyền thông",
      duration: "45-90 phút",
      price: "Từ $100",
      features: [
        "Phân tích nhu cầu nội dung",
        "Đề xuất chiến lược",
        "Review nội dung hiện tại",
        "Hướng dẫn SEO y tế"
      ],
      icon: MessageSquare
    },
    {
      title: "Tư vấn dự án",
      description: "Tư vấn về các dự án y tế và dược phẩm",
      duration: "60-120 phút",
      price: "Từ $200",
      features: [
        "Phân tích yêu cầu dự án",
        "Đề xuất giải pháp",
        "Lập kế hoạch thực hiện",
        "Đánh giá rủi ro"
      ],
      icon: Target
    }
  ]

  const experts = [
    {
      name: "Dr. Nguyễn Văn An",
      role: "Lead Clinical Pharmacist",
      expertise: "Đái tháo đường, Tim mạch, Nội tiết",
      experience: "15+ năm",
      languages: ["Tiếng Việt", "Tiếng Anh"],
      avatar: "NA",
      availability: "Thứ 2-6, 9:00-17:00"
    },
    {
      name: "Dr. Sarah Johnson",
      role: "Senior Medical Writer",
      expertise: "Clinical Guidelines, Medical Content",
      experience: "12+ năm",
      languages: ["Tiếng Anh", "Tiếng Tây Ban Nha"],
      avatar: "SJ",
      availability: "Thứ 2-5, 10:00-18:00"
    },
    {
      name: "Dr. Trần Thị Bình",
      role: "Regulatory Specialist",
      expertise: "Compliance, Standards, Documentation",
      experience: "10+ năm",
      languages: ["Tiếng Việt", "Tiếng Anh", "Tiếng Pháp"],
      avatar: "TB",
      availability: "Thứ 3-6, 8:00-16:00"
    }
  ]

  const process = [
    {
      step: "01",
      title: "Đặt lịch hẹn",
      description: "Chọn thời gian và chuyên gia phù hợp"
    },
    {
      step: "02",
      title: "Chuẩn bị thông tin",
      description: "Cung cấp thông tin cần thiết trước buổi tư vấn"
    },
    {
      step: "03",
      title: "Buổi tư vấn",
      description: "Gặp gỡ chuyên gia và nhận tư vấn chi tiết"
    },
    {
      step: "04",
      title: "Báo cáo và theo dõi",
      description: "Nhận báo cáo tư vấn và hỗ trợ tiếp theo"
    }
  ]

  const testimonials = [
    {
      name: "Dr. Lê Văn Cường",
      position: "Trưởng khoa Nội tiết",
      hospital: "Bệnh viện Bạch Mai",
      content: "Buổi tư vấn với DượcSĩThư rất hữu ích. Chuyên gia có kiến thức sâu rộng và đưa ra những khuyến nghị thực tế, dễ áp dụng.",
      rating: 5
    },
    {
      name: "Ms. Maria Rodriguez",
      position: "Content Manager",
      company: "Roche Vietnam",
      content: "The consultation session was excellent. The expert provided valuable insights and practical solutions for our medical content strategy.",
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4 glass-badge">
              💬 Dịch vụ chuyên nghiệp
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
              Tư vấn chuyên môn
            </h1>
            <p className="text-xl mb-8 text-white/90 leading-relaxed max-w-2xl mx-auto">
              Dịch vụ tư vấn chuyên nghiệp từ đội ngũ chuyên gia hàng đầu trong lĩnh vực 
              dược phẩm lâm sàng và nội dung y tế.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-[#3B82F6] hover:bg-white/90 font-semibold shadow-lg">
                Đặt lịch ngay
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="button-glass border-white/30 text-white hover:text-white font-semibold">
                Xem chuyên gia
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Types */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Loại hình tư vấn
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Chúng tôi cung cấp các dịch vụ tư vấn chuyên sâu, đáp ứng mọi nhu cầu của bạn.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {consultationTypes.map((type, index) => (
              <Card key={index} className="glass-card shadow-modern card-hover">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                    <type.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{type.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {type.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock3 className="h-4 w-4 mr-2" />
                      {type.duration}
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      {type.price}
                    </Badge>
                  </div>
                  <ul className="space-y-2">
                    {type.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6">
                    Đặt lịch tư vấn
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experts */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Đội ngũ chuyên gia
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Gặp gỡ các chuyên gia hàng đầu với nhiều năm kinh nghiệm trong lĩnh vực y tế.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {experts.map((expert, index) => (
              <Card key={index} className="glass-card shadow-modern card-hover">
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-semibold text-xl">{expert.avatar}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">{expert.name}</h3>
                    <p className="text-blue-600 font-medium mb-2">{expert.role}</p>
                    <div className="flex items-center justify-center text-sm text-gray-600 mb-3">
                      <Clock className="h-4 w-4 mr-1" />
                      {expert.experience} kinh nghiệm
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Chuyên môn</h4>
                      <p className="text-sm text-gray-600">{expert.expertise}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Ngôn ngữ</h4>
                      <div className="flex flex-wrap gap-1">
                        {expert.languages.map((lang, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Lịch làm việc</h4>
                      <p className="text-sm text-gray-600">{expert.availability}</p>
                    </div>
                  </div>

                  <Button className="w-full mt-6">
                    <UserCheck className="mr-2 h-4 w-4" />
                    Đặt lịch với chuyên gia
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Quy trình tư vấn
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Quy trình đơn giản, chuyên nghiệp để bạn nhận được tư vấn chất lượng cao nhất.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">{step.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Khách hàng nói gì
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Những phản hồi từ khách hàng đã sử dụng dịch vụ tư vấn của chúng tôi.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="glass-card shadow-modern">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-semibold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.position}</p>
                      <p className="text-sm text-gray-500">{testimonial.hospital || testimonial.company}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">{testimonial.content}</p>
                  <div className="flex items-center">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Sẵn sàng đặt lịch tư vấn?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Chọn thời gian phù hợp và gặp gỡ chuyên gia của chúng tôi để nhận tư vấn chuyên nghiệp.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="glass-card">
              <CardContent className="p-6">
                <Video className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Video Call</h3>
                <p className="text-sm text-gray-600">Tư vấn trực tuyến qua Zoom/Teams</p>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-6">
                <Phone className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Điện thoại</h3>
                <p className="text-sm text-gray-600">Tư vấn qua điện thoại</p>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-6">
                <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-900 mb-2">Trực tiếp</h3>
                <p className="text-sm text-gray-600">Gặp mặt tại văn phòng</p>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-white/90 font-semibold">
              <Calendar className="mr-2 h-5 w-5" />
              Đặt lịch ngay
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Mail className="mr-2 h-5 w-5" />
              Gửi yêu cầu
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

