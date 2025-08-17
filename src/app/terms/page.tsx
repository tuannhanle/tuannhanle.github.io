import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { FileText, CheckCircle, AlertTriangle, Shield, Users, Scale } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

export default function TermsPage() {
  const termsSections = [
    {
      title: 'Điều khoản sử dụng',
      description: 'Bằng việc truy cập và sử dụng website PharmaWeb, bạn đồng ý tuân thủ các điều khoản sau.',
      items: [
        'Sử dụng website cho mục đích hợp pháp',
        'Không vi phạm quyền sở hữu trí tuệ',
        'Không gây quá tải hoặc làm gián đoạn hệ thống',
        'Tuân thủ các quy định pháp luật hiện hành'
      ]
    },
    {
      title: 'Đăng ký tài khoản',
      description: 'Khi đăng ký tài khoản, bạn cam kết cung cấp thông tin chính xác và bảo mật.',
      items: [
        'Thông tin cá nhân phải chính xác và đầy đủ',
        'Bảo mật thông tin đăng nhập tài khoản',
        'Không chia sẻ tài khoản với người khác',
        'Thông báo ngay khi phát hiện vi phạm bảo mật'
      ]
    },
    {
      title: 'Mua hàng và thanh toán',
      description: 'Các điều khoản liên quan đến việc mua hàng và thanh toán trên website.',
      items: [
        'Giá cả có thể thay đổi mà không báo trước',
        'Thanh toán được xử lý an toàn qua cổng thanh toán',
        'Đơn hàng chỉ được xác nhận sau khi thanh toán thành công',
        'Chúng tôi có quyền từ chối đơn hàng không hợp lệ'
      ]
    },
    {
      title: 'Giao hàng và vận chuyển',
      description: 'Quy định về thời gian và phí giao hàng cho các đơn hàng.',
      items: [
        'Thời gian giao hàng từ 1-3 ngày làm việc',
        'Phí vận chuyển được tính theo khoảng cách',
        'Miễn phí vận chuyển cho đơn hàng trên 500,000đ',
        'Khách hàng chịu trách nhiệm kiểm tra hàng khi nhận'
      ]
    }
  ]

  const userResponsibilities = [
    {
      title: 'Sử dụng đúng mục đích',
      description: 'Chỉ sử dụng website cho mục đích mua sắm và tìm hiểu thông tin sản phẩm'
    },
    {
      title: 'Bảo mật thông tin',
      description: 'Không chia sẻ thông tin đăng nhập và bảo vệ thông tin cá nhân'
    },
    {
      title: 'Tuân thủ pháp luật',
      description: 'Không sử dụng website để thực hiện các hành vi vi phạm pháp luật'
    },
    {
      title: 'Tôn trọng cộng đồng',
      description: 'Không đăng nội dung xấu, spam hoặc gây hại cho người khác'
    }
  ]

  const companyRights = [
    {
      title: 'Quyền từ chối dịch vụ',
      description: 'Chúng tôi có quyền từ chối phục vụ cho bất kỳ ai vi phạm điều khoản'
    },
    {
      title: 'Thay đổi điều khoản',
      description: 'Có thể cập nhật điều khoản sử dụng mà không cần báo trước'
    },
    {
      title: 'Giới hạn trách nhiệm',
      description: 'Không chịu trách nhiệm về thiệt hại gián tiếp từ việc sử dụng website'
    },
    {
      title: 'Bảo vệ quyền lợi',
      description: 'Có quyền bảo vệ quyền lợi hợp pháp của mình và khách hàng khác'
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
              <FileText className="mr-2 h-4 w-4" />
              Điều khoản pháp lý
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Điều khoản sử dụng
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Vui lòng đọc kỹ các điều khoản sử dụng trước khi sử dụng dịch vụ của chúng tôi. 
              Việc sử dụng website đồng nghĩa với việc bạn đồng ý với các điều khoản này.
            </p>
          </div>
        </div>
      </section>

      {/* Terms Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Điều khoản sử dụng website
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Điều khoản sử dụng này quy định các quy tắc và điều kiện khi bạn 
                  truy cập và sử dụng website PharmaWeb.
                </p>
                <p>
                  Bằng việc sử dụng website, bạn đồng ý tuân thủ tất cả các điều khoản 
                  và điều kiện được nêu trong tài liệu này.
                </p>
                <p>
                  Chúng tôi khuyến nghị bạn đọc kỹ toàn bộ nội dung trước khi 
                  sử dụng bất kỳ dịch vụ nào của chúng tôi.
                </p>
              </div>
            </div>
            <div>
              <Card className="border-0 shadow-xl glass-card">
                <CardContent className="p-8">
                  <div className="text-center">
                    <div className="text-6xl mb-6">📋</div>
                    <CardTitle className="text-2xl font-bold text-gray-900 mb-4">
                      Điều khoản rõ ràng
                    </CardTitle>
                    <CardDescription className="text-lg leading-relaxed">
                      Chúng tôi cam kết cung cấp thông tin minh bạch và dễ hiểu 
                      về quyền lợi và nghĩa vụ của bạn.
                    </CardDescription>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Chi tiết điều khoản
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tìm hiểu các điều khoản quan trọng khi sử dụng dịch vụ của chúng tôi
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {termsSections.map((section, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 border-0 glass-card">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-primary-100 w-10 h-10 rounded-full flex items-center justify-center">
                      <Scale className="h-5 w-5 text-primary-600" />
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

      {/* User Responsibilities */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trách nhiệm của người dùng
            </h2>
            <p className="text-lg text-gray-600">
              Những điều bạn cần tuân thủ khi sử dụng dịch vụ của chúng tôi
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {userResponsibilities.map((responsibility, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 border-0 glass-card">
                <CardHeader className="pb-4">
                  <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-primary-600" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    {responsibility.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {responsibility.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Rights */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Quyền của công ty
            </h2>
            <p className="text-lg text-gray-600">
              Những quyền mà chúng tôi có để đảm bảo dịch vụ tốt nhất
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyRights.map((right, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 border-0 glass-card">
                <CardHeader className="pb-4">
                  <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-primary-600" />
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

      {/* Important Notice */}
      <section className="py-16 bg-yellow-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-0 shadow-lg bg-yellow-100 border-yellow-200">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <AlertTriangle className="h-12 w-12 text-yellow-600" />
              </div>
              <CardTitle className="text-2xl font-bold text-yellow-800">
                Lưu ý quan trọng
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-4 text-yellow-700">
                <p className="text-lg">
                  Việc sử dụng website PharmaWeb đồng nghĩa với việc bạn đã đọc, 
                  hiểu và đồng ý với tất cả các điều khoản sử dụng này.
                </p>
                <p>
                  Nếu bạn không đồng ý với bất kỳ điều khoản nào, vui lòng không 
                  sử dụng dịch vụ của chúng tôi.
                </p>
                <p className="font-semibold">
                  Chúng tôi có quyền cập nhật điều khoản này bất cứ lúc nào mà không cần báo trước.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-0 shadow-lg glass-card">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-gray-900">
                Cần giải thích thêm?
              </CardTitle>
              <CardDescription className="text-lg">
                Liên hệ với chúng tôi nếu bạn có thắc mắc về điều khoản sử dụng
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Email</h4>
                  <p className="text-primary-600">legal@pharmaweb.com</p>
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
            Điều khoản này có thể được cập nhật định kỳ. Vui lòng kiểm tra thường xuyên.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
