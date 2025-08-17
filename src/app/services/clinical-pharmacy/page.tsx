import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Clock, Users, Award, Shield, FileText, Phone, Mail, MapPin, ArrowRight, Star } from "lucide-react"
import Link from "next/link"

export default function ClinicalPharmacyPage() {
  const services = [
    {
      title: "Đánh giá thuốc lâm sàng",
      description: "Phân tích tương tác thuốc, liều lượng và hiệu quả điều trị",
      icon: FileText,
      features: [
        "Phân tích tương tác thuốc-thuốc",
        "Đánh giá liều lượng phù hợp",
        "Theo dõi hiệu quả điều trị",
        "Tư vấn thay thế thuốc an toàn"
      ]
    },
    {
      title: "Tư vấn dựa trên bằng chứng",
      description: "Cung cấp khuyến nghị dựa trên nghiên cứu khoa học mới nhất",
      icon: Award,
      features: [
        "Cập nhật guideline mới nhất",
        "Phân tích meta-analysis",
        "Đánh giá chất lượng nghiên cứu",
        "Khuyến nghị điều trị tối ưu"
      ]
    },
    {
      title: "Quản lý tác dụng phụ",
      description: "Theo dõi và xử lý các tác dụng phụ của thuốc",
      icon: Shield,
      features: [
        "Phát hiện sớm tác dụng phụ",
        "Xử lý khẩn cấp",
        "Báo cáo ADR",
        "Phòng ngừa tái phát"
      ]
    }
  ]

  const process = [
    {
      step: "01",
      title: "Đánh giá ban đầu",
      description: "Thu thập thông tin bệnh nhân và phác đồ điều trị hiện tại"
    },
    {
      step: "02",
      title: "Phân tích chuyên sâu",
      description: "Đánh giá tương tác thuốc, liều lượng và hiệu quả"
    },
    {
      step: "03",
      title: "Đề xuất điều trị",
      description: "Đưa ra khuyến nghị dựa trên bằng chứng khoa học"
    },
    {
      step: "04",
      title: "Theo dõi và điều chỉnh",
      description: "Giám sát hiệu quả và điều chỉnh phác đồ khi cần"
    }
  ]

  const testimonials = [
    {
      name: "Dr. Nguyễn Văn An",
      position: "Trưởng khoa Dược",
      hospital: "Bệnh viện Bạch Mai",
      content: "DượcSĩThư đã giúp chúng tôi cải thiện đáng kể việc quản lý thuốc và giảm thiểu tác dụng phụ cho bệnh nhân.",
      rating: 5,
      avatar: "NA"
    },
    {
      name: "Dr. Sarah Johnson",
      position: "Clinical Pharmacist",
      hospital: "Memorial Hospital, USA",
      content: "The team's expertise in clinical pharmacy has been invaluable for our patient care protocols.",
      rating: 5,
      avatar: "SJ"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4 glass-badge font-medium px-4 py-2 text-sm text-white">
              🏥 Dịch vụ chuyên nghiệp
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
              Dược phẩm
              <span className="block gradient-text">lâm sàng</span>
            </h1>
            <p className="text-xl mb-8 text-white/90 leading-relaxed max-w-2xl mx-auto">
              Dịch vụ dược phẩm lâm sàng chuyên nghiệp, dựa trên bằng chứng khoa học, 
              đảm bảo an toàn và hiệu quả điều trị cho bệnh nhân.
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
              Chúng tôi cung cấp các dịch vụ dược phẩm lâm sàng toàn diện, 
              đáp ứng mọi nhu cầu của bệnh viện và phòng khám.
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

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Quy trình làm việc
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Quy trình chuyên nghiệp, đảm bảo chất lượng và hiệu quả cao nhất.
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
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Khách hàng nói gì
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Những phản hồi từ các bệnh viện và chuyên gia y tế hàng đầu.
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
                      <p className="text-sm text-gray-500">{testimonial.hospital}</p>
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
            Liên hệ ngay để được tư vấn miễn phí về dịch vụ dược phẩm lâm sàng.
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

