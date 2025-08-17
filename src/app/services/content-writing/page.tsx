import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Clock, Users, Award, Shield, FileText, Phone, Mail, MapPin, ArrowRight, Star, PenTool, Globe, Search, BookOpen } from "lucide-react"
import Link from "next/link"

export default function ContentWritingPage() {
  const services = [
    {
      title: "Viết nội dung SEO y tế",
      description: "Tối ưu hóa nội dung cho công cụ tìm kiếm với từ khóa y tế",
      icon: Search,
      features: [
        "Nghiên cứu từ khóa y tế",
        "Tối ưu hóa SEO on-page",
        "Viết nội dung hấp dẫn",
        "Tăng thứ hạng tìm kiếm"
      ]
    },
    {
      title: "Medical Writing chuyên nghiệp",
      description: "Viết tài liệu y tế chuyên nghiệp cho các đối tượng khác nhau",
      icon: PenTool,
      features: [
        "Tài liệu lâm sàng",
        "Báo cáo nghiên cứu",
        "Hướng dẫn điều trị",
        "Tài liệu giáo dục bệnh nhân"
      ]
    },
    {
      title: "Đa ngôn ngữ y tế",
      description: "Dịch và thích ứng nội dung y tế cho thị trường toàn cầu",
      icon: Globe,
      features: [
        "Dịch thuật y tế chuyên ngành",
        "Thích ứng văn hóa",
        "Đảm bảo độ chính xác",
        "Tuân thủ quy định địa phương"
      ]
    }
  ]

  const contentTypes = [
    {
      title: "Nội dung cho bệnh nhân",
      description: "Thông tin dễ hiểu, ngôn ngữ đơn giản",
      examples: ["Hướng dẫn sử dụng thuốc", "Thông tin bệnh lý", "Lời khuyên sức khỏe"]
    },
    {
      title: "Nội dung cho chuyên gia",
      description: "Thông tin chuyên sâu, bằng chứng khoa học",
      examples: ["Báo cáo nghiên cứu", "Guideline điều trị", "Tài liệu hội nghị"]
    },
    {
      title: "Nội dung marketing y tế",
      description: "Nội dung quảng cáo tuân thủ quy định",
      examples: ["Brochure sản phẩm", "Website công ty", "Tài liệu đào tạo"]
    }
  ]

  const process = [
    {
      step: "01",
      title: "Phân tích yêu cầu",
      description: "Hiểu rõ đối tượng, mục tiêu và yêu cầu nội dung"
    },
    {
      step: "02",
      title: "Nghiên cứu và lập kế hoạch",
      description: "Thu thập thông tin, nghiên cứu từ khóa và lập outline"
    },
    {
      step: "03",
      title: "Viết và chỉnh sửa",
      description: "Viết nội dung và chỉnh sửa theo feedback"
    },
    {
      step: "04",
      title: "Tối ưu và xuất bản",
      description: "Tối ưu SEO, kiểm tra chất lượng và xuất bản"
    }
  ]

  const testimonials = [
    {
      name: "Dr. Trần Thị Bình",
      position: "Content Manager",
      company: "Roche Vietnam",
      content: "DượcSĩThư đã giúp chúng tôi tạo ra những nội dung y tế chất lượng cao, đáp ứng cả nhu cầu chuyên môn và marketing.",
      rating: 5,
      avatar: "TB"
    },
    {
      name: "Dr. Michael Chen",
      position: "Medical Director",
      company: "Pfizer Asia",
      content: "The content writing team demonstrates exceptional expertise in medical communication and regulatory compliance.",
      rating: 5,
      avatar: "MC"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4 glass-badge font-medium px-4 py-2 text-sm text-white">
              ✍️ Dịch vụ chuyên nghiệp
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
              Viết nội dung
              <span className="block gradient-text">y tế</span>
            </h1>
            <p className="text-xl mb-8 text-white/90 leading-relaxed max-w-2xl mx-auto">
              Dịch vụ viết nội dung y tế chuyên nghiệp, dựa trên bằng chứng khoa học, 
              đáp ứng mọi nhu cầu từ bệnh nhân đến chuyên gia y tế.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-[#3B82F6] hover:bg-white/90 font-semibold shadow-lg">
                Tư vấn miễn phí
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="button-glass border-white/30 text-white hover:text-white font-semibold">
                Xem portfolio
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Dịch vụ chuyên sâu
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Chúng tôi cung cấp các dịch vụ viết nội dung y tế toàn diện, 
              đáp ứng mọi nhu cầu của ngành y tế.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <Card key={index} className="glass-card shadow-modern card-hover">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Content Types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Loại nội dung
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Chúng tôi chuyên viết các loại nội dung y tế khác nhau, 
              phù hợp với từng đối tượng mục tiêu.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {contentTypes.map((type, index) => (
              <Card key={index} className="glass-card shadow-modern card-hover">
                <CardHeader>
                  <CardTitle className="text-xl">{type.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {type.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {type.examples.map((example, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <BookOpen className="h-4 w-4 text-blue-500 mr-2 flex-shrink-0" />
                        {example}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Quy trình làm việc
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Quy trình chuyên nghiệp, đảm bảo chất lượng nội dung cao nhất.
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
              Những phản hồi từ các công ty dược phẩm và tổ chức y tế.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="glass-card shadow-modern">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-semibold">{testimonial.avatar}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.position}</p>
                      <p className="text-sm text-gray-500">{testimonial.company}</p>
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Sẵn sàng bắt đầu?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Liên hệ ngay để được tư vấn miễn phí về dịch vụ viết nội dung y tế.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-white/90 font-semibold">
              <Phone className="mr-2 h-5 w-5" />
              Gọi ngay: 0123 456 789
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Mail className="mr-2 h-5 w-5" />
              Gửi email
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

