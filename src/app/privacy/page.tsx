import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Shield, Lock, Eye, FileText, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

export default function PrivacyPage() {
  const privacySections = [
    {
      title: 'Thu thập thông tin',
      description: 'Chúng tôi thu thập thông tin cá nhân khi bạn đăng ký, đặt hàng hoặc liên hệ với chúng tôi.',
      items: [
        'Thông tin cá nhân: tên, email, số điện thoại',
        'Thông tin địa chỉ giao hàng',
        'Lịch sử mua hàng và tương tác',
        'Thông tin thiết bị và trình duyệt'
      ]
    },
    {
      title: 'Sử dụng thông tin',
      description: 'Thông tin của bạn được sử dụng để cung cấp dịch vụ và cải thiện trải nghiệm.',
      items: [
        'Xử lý đơn hàng và giao hàng',
        'Tư vấn sản phẩm phù hợp',
        'Gửi thông báo và cập nhật',
        'Cải thiện dịch vụ khách hàng'
      ]
    },
    {
      title: 'Bảo vệ thông tin',
      description: 'Chúng tôi cam kết bảo vệ thông tin cá nhân của bạn bằng các biện pháp bảo mật tiên tiến.',
      items: [
        'Mã hóa SSL/TLS cho dữ liệu truyền tải',
        'Bảo mật cơ sở dữ liệu với firewall',
        'Kiểm soát truy cập nghiêm ngặt',
        'Tuân thủ quy định GDPR và PDPA'
      ]
    },
    {
      title: 'Chia sẻ thông tin',
      description: 'Chúng tôi không bán, trao đổi hoặc chuyển giao thông tin cá nhân cho bên thứ ba.',
      items: [
        'Chỉ chia sẻ với đối tác giao hàng cần thiết',
        'Tuân thủ yêu cầu pháp lý',
        'Bảo vệ quyền lợi và an toàn của người dùng',
        'Thông báo trước khi chia sẻ (nếu có)'
      ]
    }
  ]

  const userRights = [
    {
      title: 'Quyền truy cập',
      description: 'Bạn có quyền truy cập và xem thông tin cá nhân của mình'
    },
    {
      title: 'Quyền chỉnh sửa',
      description: 'Bạn có thể cập nhật hoặc sửa đổi thông tin cá nhân'
    },
    {
      title: 'Quyền xóa',
      description: 'Bạn có thể yêu cầu xóa thông tin cá nhân của mình'
    },
    {
      title: 'Quyền từ chối',
      description: 'Bạn có thể từ chối nhận thông tin marketing'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4 bg-white/20 text-white border-white/30">
              <Shield className="mr-2 h-4 w-4" />
              Bảo mật thông tin
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Chính sách bảo mật
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Chúng tôi cam kết bảo vệ quyền riêng tư và thông tin cá nhân của bạn 
              theo các tiêu chuẩn bảo mật cao nhất.
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Cam kết bảo mật của chúng tôi
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Tại PharmaWeb, chúng tôi hiểu rằng việc bảo vệ thông tin cá nhân 
                  của khách hàng là ưu tiên hàng đầu.
                </p>
                <p>
                  Chính sách bảo mật này mô tả cách chúng tôi thu thập, sử dụng, 
                  bảo vệ và chia sẻ thông tin của bạn khi sử dụng dịch vụ của chúng tôi.
                </p>
                <p>
                  Chúng tôi tuân thủ nghiêm ngặt các quy định về bảo vệ dữ liệu 
                  và cam kết duy trì tính minh bạch trong mọi hoạt động.
                </p>
              </div>
            </div>
            <div>
              <Card className="border-0 shadow-xl glass-card">
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="text-6xl mb-6">🔒</div>
                    <CardTitle className="text-2xl font-bold text-gray-900 mb-4">
                      Bảo mật 100%
                    </CardTitle>
                    <CardDescription className="text-lg leading-relaxed">
                      Thông tin của bạn được bảo vệ bằng công nghệ mã hóa tiên tiến 
                      và các biện pháp bảo mật đa lớp.
                    </CardDescription>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Sections */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Chi tiết chính sách bảo mật
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tìm hiểu cách chúng tôi xử lý và bảo vệ thông tin của bạn
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {privacySections.map((section, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 border-0 glass-card">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-primary-100 w-10 h-10 rounded-full flex items-center justify-center">
                      <Lock className="h-5 w-5 text-primary-600" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900">
                      {section.title}
                    </CardTitle>
                  </div>
                  <CardDescription className="text-gray-600">
                    {section.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* User Rights */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Quyền của người dùng
            </h2>
            <p className="text-lg text-gray-600">
              Bạn có những quyền sau đối với thông tin cá nhân của mình
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {userRights.map((right, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 border-0 glass-card">
                <CardHeader className="pb-4">
                  <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Eye className="h-8 w-8 text-primary-600" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    {right.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {right.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-0 shadow-lg glass-card">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-gray-900">
                Có câu hỏi về bảo mật?
              </CardTitle>
              <CardDescription className="text-lg">
                Liên hệ với chúng tôi nếu bạn có bất kỳ thắc mắc nào về chính sách bảo mật
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Email</h4>
                  <p className="text-primary-600">privacy@pharmaweb.com</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Hotline</h4>
                  <p className="text-primary-600">0123 456 789</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Địa chỉ</h4>
                  <p className="text-gray-600">123 Đường ABC, Quận 1, TP.HCM</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-600">
            <strong>Cập nhật lần cuối:</strong> 15/01/2024
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Chính sách này có thể được cập nhật định kỳ. Vui lòng kiểm tra thường xuyên.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
