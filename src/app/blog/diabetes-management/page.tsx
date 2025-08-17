import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Clock, Users, Award, Shield, FileText, Phone, Mail, MapPin, ArrowRight, Star, Calendar, Globe, Target, TrendingUp, Share2, Bookmark, Eye, MessageCircle, ThumbsUp } from "lucide-react"
import Link from "next/link"

export default function DiabetesManagementPage() {
  const articleData = {
    title: "Quản lý đái tháo đường: Hướng dẫn toàn diện cho bệnh nhân và chuyên gia y tế",
    author: "Dr. Nguyễn Văn An",
    authorRole: "Clinical Pharmacist",
    publishDate: "15/01/2024",
    readTime: "8 phút",
    category: "Bệnh nội tiết",
    tags: ["Đái tháo đường", "Quản lý bệnh", "Điều trị", "Lối sống"],
    views: 1247,
    likes: 89,
    comments: 23,
    featured: true
  }

  const tableOfContents = [
    { title: "Tổng quan về đái tháo đường", id: "overview" },
    { title: "Chẩn đoán và phân loại", id: "diagnosis" },
    { title: "Nguyên tắc điều trị", id: "treatment" },
    { title: "Quản lý lối sống", id: "lifestyle" },
    { title: "Theo dõi và đánh giá", id: "monitoring" },
    { title: "Biến chứng và phòng ngừa", id: "complications" }
  ]

  const relatedArticles = [
    {
      title: "Chế độ ăn cho bệnh nhân đái tháo đường",
      excerpt: "Hướng dẫn chi tiết về chế độ ăn phù hợp cho bệnh nhân đái tháo đường...",
      author: "Dr. Trần Thị Bình",
      date: "10/01/2024",
      readTime: "5 phút",
      category: "Dinh dưỡng"
    },
    {
      title: "Thuốc điều trị đái tháo đường mới nhất",
      excerpt: "Cập nhật về các loại thuốc điều trị đái tháo đường mới được phê duyệt...",
      author: "Dr. Sarah Johnson",
      date: "08/01/2024",
      readTime: "6 phút",
      category: "Dược phẩm"
    }
  ]

  const authorInfo = {
    name: "Dr. Nguyễn Văn An",
    role: "Clinical Pharmacist",
    expertise: "Đái tháo đường, Nội tiết, Dược phẩm lâm sàng",
    experience: "15+ năm kinh nghiệm",
    avatar: "NA",
    bio: "Chuyên gia dược phẩm lâm sàng với hơn 15 năm kinh nghiệm trong lĩnh vực đái tháo đường và nội tiết. Đã tham gia nhiều nghiên cứu lâm sàng và xuất bản nhiều bài báo khoa học về quản lý đái tháo đường."
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4 glass-badge">
              📚 Kiến thức y tế
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
              Quản lý đái tháo đường
            </h1>
            <p className="text-xl mb-8 text-white/90 leading-relaxed max-w-3xl mx-auto">
              Hướng dẫn toàn diện về quản lý đái tháo đường cho bệnh nhân và chuyên gia y tế, 
              dựa trên bằng chứng khoa học mới nhất.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center space-x-4 text-white/80">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>{articleData.publishDate}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  <span>{articleData.readTime}</span>
                </div>
                <div className="flex items-center">
                  <Eye className="h-4 w-4 mr-2" />
                  <span>{articleData.views} lượt xem</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Article Meta */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <Badge variant="outline">{articleData.category}</Badge>
                    {articleData.featured && (
                      <Badge className="bg-yellow-100 text-yellow-800">Nổi bật</Badge>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Share2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Bookmark className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 text-gray-600 mb-6">
                  <div className="flex items-center">
                    <ThumbsUp className="h-4 w-4 mr-2" />
                    <span>{articleData.likes}</span>
                  </div>
                  <div className="flex items-center">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    <span>{articleData.comments}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {articleData.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Article Body */}
              <article className="prose prose-lg max-w-none">
                <h2 id="overview">Tổng quan về đái tháo đường</h2>
                <p>
                  Đái tháo đường là một bệnh rối loạn chuyển hóa mạn tính, đặc trưng bởi tình trạng tăng glucose máu 
                  do thiếu hụt insulin hoặc kháng insulin. Bệnh ảnh hưởng đến hàng triệu người trên toàn thế giới và 
                  là nguyên nhân hàng đầu gây ra các biến chứng nghiêm trọng như bệnh tim mạch, suy thận, mù lòa và 
                  cắt cụt chi.
                </p>

                <h3>Phân loại đái tháo đường</h3>
                <ul>
                  <li><strong>Đái tháo đường type 1:</strong> Do phá hủy tế bào beta của tuyến tụy, dẫn đến thiếu insulin tuyệt đối</li>
                  <li><strong>Đái tháo đường type 2:</strong> Do kháng insulin và thiếu insulin tương đối</li>
                  <li><strong>Đái tháo đường thai kỳ:</strong> Xuất hiện trong thời kỳ mang thai</li>
                  <li><strong>Đái tháo đường do nguyên nhân khác:</strong> Bệnh tụy, thuốc, hội chứng di truyền</li>
                </ul>

                <h2 id="diagnosis">Chẩn đoán và phân loại</h2>
                <p>
                  Chẩn đoán đái tháo đường dựa trên các tiêu chuẩn của Hiệp hội Đái tháo đường Hoa Kỳ (ADA) và 
                  Tổ chức Y tế Thế giới (WHO). Các xét nghiệm chính bao gồm:
                </p>

                <div className="bg-blue-50 p-6 rounded-lg my-6">
                  <h4 className="text-lg font-semibold mb-3">Tiêu chuẩn chẩn đoán đái tháo đường</h4>
                  <ul className="space-y-2">
                    <li><strong>Glucose máu lúc đói ≥ 126 mg/dL (7.0 mmol/L)</strong></li>
                    <li><strong>Glucose máu 2 giờ sau uống 75g glucose ≥ 200 mg/dL (11.1 mmol/L)</strong></li>
                    <li><strong>HbA1c ≥ 6.5% (48 mmol/mol)</strong></li>
                    <li><strong>Glucose máu ngẫu nhiên ≥ 200 mg/dL (11.1 mmol/L) + triệu chứng điển hình</strong></li>
                  </ul>
                </div>

                <h2 id="treatment">Nguyên tắc điều trị</h2>
                <p>
                  Điều trị đái tháo đường cần tiếp cận toàn diện, bao gồm:
                </p>

                <h3>1. Điều chỉnh lối sống</h3>
                <ul>
                  <li>Chế độ ăn hợp lý</li>
                  <li>Tăng cường hoạt động thể chất</li>
                  <li>Giảm cân (nếu thừa cân/béo phì)</li>
                  <li>Bỏ thuốc lá</li>
                </ul>

                <h3>2. Điều trị bằng thuốc</h3>
                <p>
                  Lựa chọn thuốc phụ thuộc vào loại đái tháo đường, mức độ nghiêm trọng và các bệnh đi kèm:
                </p>

                <div className="overflow-x-auto my-6">
                  <table className="min-w-full border border-gray-200">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="border border-gray-200 px-4 py-2 text-left">Nhóm thuốc</th>
                        <th className="border border-gray-200 px-4 py-2 text-left">Cơ chế tác dụng</th>
                        <th className="border border-gray-200 px-4 py-2 text-left">Ưu điểm</th>
                        <th className="border border-gray-200 px-4 py-2 text-left">Nhược điểm</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-200 px-4 py-2">Metformin</td>
                        <td className="border border-gray-200 px-4 py-2">Giảm sản xuất glucose ở gan</td>
                        <td className="border border-gray-200 px-4 py-2">Thuốc đầu tay, an toàn</td>
                        <td className="border border-gray-200 px-4 py-2">Tác dụng phụ tiêu hóa</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-200 px-4 py-2">Sulfonylurea</td>
                        <td className="border border-gray-200 px-4 py-2">Kích thích tiết insulin</td>
                        <td className="border border-gray-200 px-4 py-2">Hiệu quả cao</td>
                        <td className="border border-gray-200 px-4 py-2">Nguy cơ hạ đường huyết</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-200 px-4 py-2">DPP-4 inhibitors</td>
                        <td className="border border-gray-200 px-4 py-2">Tăng GLP-1 nội sinh</td>
                        <td className="border border-gray-200 px-4 py-2">An toàn, ít tác dụng phụ</td>
                        <td className="border border-gray-200 px-4 py-2">Hiệu quả trung bình</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h2 id="lifestyle">Quản lý lối sống</h2>
                <p>
                  Lối sống đóng vai trò quan trọng trong quản lý đái tháo đường. Dưới đây là những khuyến nghị chi tiết:
                </p>

                <h3>Chế độ ăn</h3>
                <ul>
                  <li><strong>Carbohydrate:</strong> 45-65% tổng năng lượng, ưu tiên carbohydrate phức hợp</li>
                  <li><strong>Protein:</strong> 15-20% tổng năng lượng</li>
                  <li><strong>Chất béo:</strong> 25-35% tổng năng lượng, ưu tiên chất béo không bão hòa</li>
                  <li><strong>Chất xơ:</strong> 25-30g/ngày</li>
                </ul>

                <h3>Hoạt động thể chất</h3>
                <ul>
                  <li>150 phút/tuần hoạt động aerobic cường độ trung bình</li>
                  <li>2-3 buổi/tuần tập luyện sức mạnh</li>
                  <li>Giảm thời gian ngồi, tăng vận động hàng ngày</li>
                </ul>

                <h2 id="monitoring">Theo dõi và đánh giá</h2>
                <p>
                  Theo dõi thường xuyên giúp đánh giá hiệu quả điều trị và phát hiện sớm các biến chứng:
                </p>

                <div className="grid md:grid-cols-2 gap-6 my-6">
                  <Card className="glass-card">
                    <CardHeader>
                      <CardTitle className="text-lg">Theo dõi glucose máu</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• Glucose máu lúc đói</li>
                        <li>• Glucose máu sau ăn 2 giờ</li>
                        <li>• HbA1c mỗi 3-6 tháng</li>
                        <li>• Theo dõi liên tục (nếu cần)</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="glass-card">
                    <CardHeader>
                      <CardTitle className="text-lg">Theo dõi biến chứng</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• Khám mắt hàng năm</li>
                        <li>• Xét nghiệm chức năng thận</li>
                        <li>• Khám bàn chân định kỳ</li>
                        <li>• Đánh giá tim mạch</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <h2 id="complications">Biến chứng và phòng ngừa</h2>
                <p>
                  Đái tháo đường có thể gây ra nhiều biến chứng nghiêm trọng nếu không được kiểm soát tốt:
                </p>

                <h3>Biến chứng mạch máu nhỏ</h3>
                <ul>
                  <li><strong>Bệnh võng mạc:</strong> Tổn thương mạch máu võng mạc, có thể dẫn đến mù lòa</li>
                  <li><strong>Bệnh thận:</strong> Tổn thương cầu thận, có thể dẫn đến suy thận</li>
                  <li><strong>Bệnh thần kinh:</strong> Tổn thương dây thần kinh, đặc biệt ở bàn chân</li>
                </ul>

                <h3>Biến chứng mạch máu lớn</h3>
                <ul>
                  <li><strong>Bệnh tim mạch:</strong> Nhồi máu cơ tim, đột quỵ</li>
                  <li><strong>Bệnh mạch máu ngoại vi:</strong> Tắc mạch chi dưới</li>
                </ul>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 my-6">
                  <h4 className="text-lg font-semibold text-yellow-800 mb-2">Lưu ý quan trọng</h4>
                  <p className="text-yellow-700">
                    Kiểm soát tốt glucose máu, huyết áp và lipid máu là chìa khóa để phòng ngừa biến chứng. 
                    Bệnh nhân cần tuân thủ điều trị và tái khám định kỳ theo hướng dẫn của bác sĩ.
                  </p>
                </div>

                <h2>Kết luận</h2>
                <p>
                  Quản lý đái tháo đường đòi hỏi sự hợp tác chặt chẽ giữa bệnh nhân, gia đình và đội ngũ y tế. 
                  Với sự tiến bộ của y học hiện đại và các phương pháp điều trị mới, bệnh nhân đái tháo đường 
                  có thể sống khỏe mạnh và giảm thiểu nguy cơ biến chứng.
                </p>
              </article>

              {/* Article Actions */}
              <div className="flex items-center justify-between mt-12 pt-8 border-t border-gray-200">
                <div className="flex items-center space-x-4">
                  <Button variant="outline">
                    <ThumbsUp className="h-4 w-4 mr-2" />
                    Thích bài viết
                  </Button>
                  <Button variant="outline">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Bình luận
                  </Button>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Share2 className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Table of Contents */}
              <Card className="glass-card shadow-modern sticky top-6">
                <CardHeader>
                  <CardTitle>Mục lục</CardTitle>
                </CardHeader>
                <CardContent>
                  <nav className="space-y-2">
                    {tableOfContents.map((item, index) => (
                      <a
                        key={index}
                        href={`#${item.id}`}
                        className="block text-sm text-gray-600 hover:text-blue-600 transition-colors py-1"
                      >
                        {item.title}
                      </a>
                    ))}
                  </nav>
                </CardContent>
              </Card>

              {/* Author Info */}
              <Card className="glass-card shadow-modern">
                <CardHeader>
                  <CardTitle>Tác giả</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mr-4">
                      <span className="text-white font-semibold">{authorInfo.avatar}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{authorInfo.name}</h4>
                      <p className="text-sm text-gray-600">{authorInfo.role}</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{authorInfo.bio}</p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div><strong>Chuyên môn:</strong> {authorInfo.expertise}</div>
                    <div><strong>Kinh nghiệm:</strong> {authorInfo.experience}</div>
                  </div>
                </CardContent>
              </Card>

              {/* Related Articles */}
              <Card className="glass-card shadow-modern">
                <CardHeader>
                  <CardTitle>Bài viết liên quan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {relatedArticles.map((article, index) => (
                    <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0">
                      <h4 className="font-medium text-gray-900 mb-2 line-clamp-2">
                        {article.title}
                      </h4>
                      <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{article.author}</span>
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Cần tư vấn chuyên môn?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Liên hệ với chuyên gia của chúng tôi để được tư vấn về quản lý đái tháo đường.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-white/90 font-semibold">
              <Phone className="mr-2 h-5 w-5" />
              Tư vấn miễn phí
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Mail className="mr-2 h-5 w-5" />
              Gửi câu hỏi
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

