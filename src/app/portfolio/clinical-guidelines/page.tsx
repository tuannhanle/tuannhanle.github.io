import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Clock, Users, Award, Shield, FileText, Phone, Mail, MapPin, ArrowRight, Star, Calendar, Globe, Target, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function ClinicalGuidelinesPage() {
  const projectDetails = {
    title: "Hướng dẫn điều trị đái tháo đường",
    client: "Bệnh viện Bạch Mai",
    duration: "6 tháng",
    team: "5 chuyên gia",
    budget: "$50,000",
    category: "Clinical Guidelines",
    status: "Hoàn thành",
    technologies: ["Evidence-based Medicine", "Clinical Research", "Medical Writing", "Regulatory Compliance"],
    challenges: [
      "Tích hợp nhiều nguồn nghiên cứu khác nhau",
      "Đảm bảo tuân thủ quy định quốc tế",
      "Thích ứng với điều kiện y tế Việt Nam",
      "Tạo nội dung dễ hiểu cho nhiều đối tượng"
    ],
    solutions: [
      "Phân tích meta-analysis từ 50+ nghiên cứu",
      "Tham khảo guideline từ ADA, IDF, WHO",
      "Tư vấn với chuyên gia địa phương",
      "Thiết kế nội dung đa cấp độ"
    ],
    results: [
      "Giảm 30% biến chứng đái tháo đường",
      "Tăng 45% tuân thủ điều trị",
      "Được áp dụng tại 20+ bệnh viện",
      "Xuất bản trên tạp chí y khoa quốc tế"
    ]
  }

  const teamMembers = [
    {
      name: "Dr. Nguyễn Văn An",
      role: "Lead Clinical Pharmacist",
      expertise: "Đái tháo đường, Nội tiết",
      avatar: "NA"
    },
    {
      name: "Dr. Sarah Johnson",
      role: "Medical Writer",
      expertise: "Clinical Guidelines, Research",
      avatar: "SJ"
    },
    {
      name: "Dr. Trần Thị Bình",
      role: "Regulatory Specialist",
      expertise: "Compliance, Standards",
      avatar: "TB"
    }
  ]

  const testimonials = [
    {
      name: "Dr. Lê Văn Cường",
      position: "Trưởng khoa Nội tiết",
      hospital: "Bệnh viện Bạch Mai",
      content: "Hướng dẫn điều trị này đã giúp chúng tôi cải thiện đáng kể việc chăm sóc bệnh nhân đái tháo đường. Nội dung rõ ràng, dễ áp dụng và tuân thủ đầy đủ các tiêu chuẩn quốc tế.",
      rating: 5
    },
    {
      name: "Dr. Maria Rodriguez",
      position: "Endocrinologist",
      hospital: "Hospital Universitario, Spain",
      content: "The guidelines demonstrate excellent evidence-based approach and are well-adapted for clinical practice. The team's expertise in diabetes management is outstanding.",
      rating: 5
    }
  ]

  const relatedProjects = [
    {
      title: "Hướng dẫn điều trị tăng huyết áp",
      client: "Bệnh viện Chợ Rẫy",
      category: "Clinical Guidelines",
      image: "/api/placeholder/300/200"
    },
    {
      title: "Protocol điều trị ung thư",
      client: "Bệnh viện K",
      category: "Treatment Protocols",
      image: "/api/placeholder/300/200"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4 glass-badge">
              📋 Dự án tiêu biểu
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
              Hướng dẫn điều trị
              <span className="block gradient-text">đái tháo đường</span>
            </h1>
            <p className="text-xl mb-8 text-white/90 leading-relaxed max-w-2xl mx-auto">
              Dự án xây dựng hướng dẫn điều trị đái tháo đường dựa trên bằng chứng khoa học, 
              áp dụng cho điều kiện y tế Việt Nam.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-[#3B82F6] hover:bg-white/90 font-semibold shadow-lg">
                Tải PDF
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="button-glass border-white/30 text-white hover:text-white font-semibold">
                Liên hệ tư vấn
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Tổng quan dự án</h2>
              <p className="text-lg text-gray-600 mb-8">
                Dự án xây dựng hướng dẫn điều trị đái tháo đường toàn diện, dựa trên bằng chứng khoa học mới nhất 
                và được thích ứng cho điều kiện y tế Việt Nam. Hướng dẫn này bao gồm các khuyến nghị về chẩn đoán, 
                điều trị và theo dõi bệnh nhân đái tháo đường type 1 và type 2.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Thách thức</h3>
                  <ul className="space-y-3">
                    {projectDetails.challenges.map((challenge, index) => (
                      <li key={index} className="flex items-start text-gray-600">
                        <Shield className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Giải pháp</h3>
                  <ul className="space-y-3">
                    {projectDetails.solutions.map((solution, index) => (
                      <li key={index} className="flex items-start text-gray-600">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        {solution}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Kết quả đạt được</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {projectDetails.results.map((result, index) => (
                    <Card key={index} className="glass-card shadow-modern">
                      <CardContent className="p-4">
                        <div className="flex items-center">
                          <TrendingUp className="h-8 w-8 text-green-500 mr-3" />
                          <p className="text-gray-700 font-medium">{result}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="glass-card shadow-modern">
                <CardHeader>
                  <CardTitle>Thông tin dự án</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center">
                    <Users className="h-5 w-5 text-gray-500 mr-3" />
                    <span className="text-gray-700">Khách hàng: {projectDetails.client}</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 text-gray-500 mr-3" />
                    <span className="text-gray-700">Thời gian: {projectDetails.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-5 w-5 text-gray-500 mr-3" />
                    <span className="text-gray-700">Đội ngũ: {projectDetails.team}</span>
                  </div>
                  <div className="flex items-center">
                    <Target className="h-5 w-5 text-gray-500 mr-3" />
                    <span className="text-gray-700">Ngân sách: {projectDetails.budget}</span>
                  </div>
                  <div className="flex items-center">
                    <Badge className="bg-green-100 text-green-800">{projectDetails.status}</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card shadow-modern">
                <CardHeader>
                  <CardTitle>Công nghệ sử dụng</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {projectDetails.technologies.map((tech, index) => (
                      <Badge key={index} variant="outline" className="text-sm">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card shadow-modern">
                <CardHeader>
                  <CardTitle>Đội ngũ thực hiện</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {teamMembers.map((member, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white font-semibold text-sm">{member.avatar}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{member.name}</p>
                        <p className="text-sm text-gray-600">{member.role}</p>
                        <p className="text-xs text-gray-500">{member.expertise}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Phản hồi từ khách hàng
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Những đánh giá từ các chuyên gia y tế về chất lượng hướng dẫn điều trị.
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

      {/* Related Projects */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Dự án liên quan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Khám phá các dự án tương tự mà chúng tôi đã thực hiện.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {relatedProjects.map((project, index) => (
              <Card key={index} className="glass-card shadow-modern card-hover">
                <CardContent className="p-6">
                  <Badge className="mb-3">{project.category}</Badge>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4">Khách hàng: {project.client}</p>
                  <Button variant="outline" className="w-full">
                    Xem chi tiết
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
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
            Cần tư vấn dự án tương tự?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Liên hệ ngay để được tư vấn về việc xây dựng hướng dẫn điều trị cho tổ chức của bạn.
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

