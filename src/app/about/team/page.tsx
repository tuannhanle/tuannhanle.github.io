import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Clock, Users, Award, Shield, FileText, Phone, Mail, MapPin, ArrowRight, Star, Calendar, Globe, Target, TrendingUp, Linkedin, Twitter, Facebook, Instagram } from "lucide-react"
import Link from "next/link"

export default function TeamPage() {
  const leadership = [
    {
      name: "Dr. Nguyễn Văn An",
      role: "CEO & Founder",
      expertise: "Clinical Pharmacy, Healthcare Innovation",
      experience: "20+ năm",
      education: "PhD Clinical Pharmacy, Harvard University",
      bio: "Chuyên gia dược phẩm lâm sàng với hơn 20 năm kinh nghiệm. Từng làm việc tại các bệnh viện hàng đầu và công ty dược phẩm quốc tế. Sáng lập DượcSĩThư với mục tiêu kết nối khoa học với truyền thông y tế.",
      avatar: "NA",
      achievements: [
        "Top 100 Healthcare Leaders 2023",
        "Published 50+ research papers",
        "Led 100+ clinical projects"
      ]
    },
    {
      name: "Dr. Sarah Johnson",
      role: "Chief Medical Officer",
      expertise: "Medical Writing, Clinical Research",
      experience: "18+ năm",
      education: "MD, Stanford University",
      bio: "Bác sĩ và chuyên gia viết nội dung y tế với kinh nghiệm quốc tế. Chuyên về guideline development và medical communication. Đã làm việc với WHO, FDA và các tổ chức y tế hàng đầu.",
      avatar: "SJ",
      achievements: [
        "WHO Consultant",
        "FDA Advisory Committee Member",
        "Award-winning Medical Writer"
      ]
    }
  ]

  const departments = [
    {
      name: "Clinical Pharmacy",
      description: "Đội ngũ dược sĩ lâm sàng chuyên nghiệp",
      members: 8,
      lead: "Dr. Trần Thị Bình",
      expertise: ["Medication Review", "Drug Interactions", "Clinical Guidelines", "Patient Safety"]
    },
    {
      name: "Medical Writing",
      description: "Chuyên gia viết nội dung y tế",
      members: 12,
      lead: "Dr. Michael Chen",
      expertise: ["Clinical Documentation", "Medical Content", "Regulatory Writing", "Patient Education"]
    },
    {
      name: "Research & Development",
      description: "Nghiên cứu và phát triển sản phẩm",
      members: 6,
      lead: "Dr. Lisa Rodriguez",
      expertise: ["Clinical Trials", "Data Analysis", "Evidence Synthesis", "Innovation"]
    },
    {
      name: "Quality Assurance",
      description: "Đảm bảo chất lượng và tuân thủ",
      members: 5,
      lead: "Dr. David Kim",
      expertise: ["Regulatory Compliance", "Quality Standards", "Audit", "Risk Management"]
    }
  ]

  const values = [
    {
      title: "Excellence",
      description: "Cam kết chất lượng cao nhất trong mọi dịch vụ",
      icon: Award
    },
    {
      title: "Innovation",
      description: "Không ngừng đổi mới và cải tiến",
      icon: TrendingUp
    },
    {
      title: "Integrity",
      description: "Đạo đức và minh bạch trong mọi hoạt động",
      icon: Shield
    },
    {
      title: "Collaboration",
      description: "Hợp tác chặt chẽ với khách hàng và đối tác",
      icon: Users
    }
  ]

  const stats = [
    { number: "50+", label: "Chuyên gia" },
    { number: "15+", label: "Năm kinh nghiệm" },
    { number: "500+", label: "Dự án hoàn thành" },
    { number: "30+", label: "Quốc gia phục vụ" }
  ]

  const testimonials = [
    {
      name: "Dr. Lê Văn Cường",
      position: "Trưởng khoa Nội tiết",
      hospital: "Bệnh viện Bạch Mai",
      content: "Đội ngũ DượcSĩThư rất chuyên nghiệp và có kiến thức sâu rộng. Họ đã giúp chúng tôi cải thiện đáng kể chất lượng chăm sóc bệnh nhân.",
      rating: 5
    },
    {
      name: "Ms. Maria Rodriguez",
      position: "Content Director",
      company: "Pfizer Asia",
      content: "The team at DượcSĩThư demonstrates exceptional expertise and professionalism. Their medical writing services have exceeded our expectations.",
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
              👥 Đội ngũ chuyên nghiệp
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
              Đội ngũ của chúng tôi
            </h1>
            <p className="text-xl mb-8 text-white/90 leading-relaxed max-w-2xl mx-auto">
              Gặp gỡ đội ngũ chuyên gia hàng đầu với nhiều năm kinh nghiệm trong lĩnh vực 
              dược phẩm lâm sàng và nội dung y tế.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-[#3B82F6] hover:bg-white/90 font-semibold shadow-lg">
                Xem portfolio
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="button-glass border-white/30 text-white hover:text-white font-semibold">
                Liên hệ chúng tôi
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ban lãnh đạo
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Đội ngũ lãnh đạo giàu kinh nghiệm với tầm nhìn chiến lược và cam kết đổi mới.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {leadership.map((leader, index) => (
              <Card key={index} className="glass-card shadow-modern">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-semibold text-2xl">{leader.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{leader.name}</h3>
                      <p className="text-blue-600 font-semibold mb-3">{leader.role}</p>
                      <p className="text-gray-600 mb-4">{leader.bio}</p>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center text-sm text-gray-600">
                          <Clock className="h-4 w-4 mr-2" />
                          <span><strong>Kinh nghiệm:</strong> {leader.experience}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Award className="h-4 w-4 mr-2" />
                          <span><strong>Học vị:</strong> {leader.education}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Target className="h-4 w-4 mr-2" />
                          <span><strong>Chuyên môn:</strong> {leader.expertise}</span>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Thành tựu nổi bật</h4>
                        <ul className="space-y-1">
                          {leader.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-center text-sm text-gray-600">
                              <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex space-x-3 mt-6">
                        <Button variant="outline" size="sm">
                          <Linkedin className="h-4 w-4 mr-2" />
                          LinkedIn
                        </Button>
                        <Button variant="outline" size="sm">
                          <Mail className="h-4 w-4 mr-2" />
                          Email
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Các phòng ban
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tổ chức chuyên nghiệp với các phòng ban chuyên môn hóa cao.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {departments.map((dept, index) => (
              <Card key={index} className="glass-card shadow-modern card-hover">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl">{dept.name}</CardTitle>
                      <CardDescription className="text-gray-600">
                        {dept.description}
                      </CardDescription>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">
                      {dept.members} thành viên
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Trưởng phòng</h4>
                      <p className="text-sm text-gray-600">{dept.lead}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Chuyên môn</h4>
                      <div className="flex flex-wrap gap-2">
                        {dept.expertise.map((skill, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Giá trị cốt lõi
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Những giá trị định hướng mọi hoạt động và quyết định của chúng tôi.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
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
              Những phản hồi từ khách hàng về chất lượng đội ngũ của chúng tôi.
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Muốn tham gia đội ngũ chúng tôi?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Chúng tôi luôn tìm kiếm những tài năng xuất sắc để cùng phát triển.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-white/90 font-semibold">
              <Mail className="mr-2 h-5 w-5" />
              Gửi CV
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Users className="mr-2 h-5 w-5" />
              Xem cơ hội nghề nghiệp
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

