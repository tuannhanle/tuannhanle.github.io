'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { 
  MapPin, Phone, Mail, Clock, Send, MessageCircle, 
  CheckCircle, AlertCircle, Loader2, Calendar
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'

const contactFormSchema = z.object({
  name: z.string().min(2, 'Tên phải có ít nhất 2 ký tự'),
  email: z.string().email('Email không hợp lệ'),
  phone: z.string().min(10, 'Số điện thoại phải có ít nhất 10 số'),
  subject: z.string().min(5, 'Chủ đề phải có ít nhất 5 ký tự'),
  category: z.string().min(1, 'Vui lòng chọn danh mục'),
  message: z.string().min(10, 'Tin nhắn phải có ít nhất 10 ký tự'),
  newsletter: z.boolean(),
  terms: z.boolean().refine(val => val === true, 'Bạn phải đồng ý với điều khoản')
})

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const form = useForm<z.infer<typeof contactFormSchema>>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      category: '',
      message: '',
      newsletter: false,
      terms: false
    }
  })

  const onSubmit = async (values: z.infer<typeof contactFormSchema>) => {
    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      console.log('Form submitted:', values)
      setSubmitStatus('success')
      form.reset()
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const categories = [
    { value: 'clinical', label: 'Tư vấn dược phẩm lâm sàng' },
    { value: 'content', label: 'Viết nội dung y tế' },
    { value: 'consultation', label: 'Tư vấn quốc tế' },
    { value: 'partnership', label: 'Hợp tác toàn cầu' },
    { value: 'research', label: 'Nghiên cứu dược phẩm' },
    { value: 'other', label: 'Khác' }
  ]

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Địa chỉ',
      content: '123 Đường ABC, Quận 1, TP.HCM',
      subContent: 'Văn phòng chính - Phục vụ toàn cầu'
    },
    {
      icon: Phone,
      title: 'Hotline',
      content: '0123 456 789',
      subContent: 'Hỗ trợ 24/7 - Tư vấn miễn phí'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@pharmawebglobal.com',
      subContent: 'Phản hồi trong 24h - Đa ngôn ngữ'
    },
    {
      icon: Clock,
      title: 'Giờ làm việc',
      content: 'Thứ 2 - Chủ nhật',
      subContent: '8:00 - 22:00'
    }
  ]

  const services = [
    {
      title: 'Tư vấn dược phẩm',
      description: 'Đội ngũ dược sĩ chuyên nghiệp tư vấn miễn phí',
      icon: '💊'
    },
    {
      title: 'Giao hàng tận nơi',
      description: 'Giao hàng nhanh chóng trong 24h',
      icon: '🚚'
    },
    {
      title: 'Hỗ trợ khách hàng',
      description: 'Chăm sóc khách hàng tận tình 24/7',
      icon: '🎧'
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
              📞 Liên hệ với chúng tôi
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Chúng tôi luôn sẵn sàng hỗ trợ
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Có câu hỏi về sản phẩm hoặc cần tư vấn chuyên môn? 
              Đội ngũ dược sĩ của chúng tôi luôn sẵn sàng giúp đỡ bạn.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 -mt-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-all duration-300 border-0 glass-card">
                <CardHeader className="pb-4">
                  <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-gray-900">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-medium text-gray-900 mb-1">
                    {item.content}
                  </p>
                  <CardDescription className="text-gray-600">
                    {item.subContent}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Services */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Enhanced Contact Form */}
            <div>
              <Card className="border-0 shadow-lg glass-card">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                    <MessageCircle className="mr-3 h-6 w-6 text-primary-600" />
                    Gửi tin nhắn cho chúng tôi
                  </CardTitle>
                  <CardDescription>
                    Điền thông tin bên dưới và chúng tôi sẽ liên hệ lại trong thời gian sớm nhất
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {submitStatus === 'success' && (
                    <Alert className="mb-6 border-green-200 bg-green-50">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <AlertTitle className="text-green-800">Gửi thành công!</AlertTitle>
                      <AlertDescription className="text-green-700">
                        Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi trong vòng 24h.
                      </AlertDescription>
                    </Alert>
                  )}

                  {submitStatus === 'error' && (
                    <Alert className="mb-6 border-red-200 bg-red-50">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <AlertTitle className="text-red-800">Có lỗi xảy ra!</AlertTitle>
                      <AlertDescription className="text-red-700">
                        Vui lòng thử lại sau hoặc liên hệ trực tiếp qua hotline.
                      </AlertDescription>
                    </Alert>
                  )}

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Họ và tên *</FormLabel>
                              <FormControl>
                                <Input placeholder="Nhập họ và tên của bạn" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Số điện thoại *</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="0123 456 789" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="example@email.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="category"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Danh mục *</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Chọn danh mục" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {categories.map((category) => (
                                    <SelectItem key={category.value} value={category.value}>
                                      {category.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Chủ đề *</FormLabel>
                              <FormControl>
                                <Input placeholder="Chủ đề cần tư vấn" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Tin nhắn *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Mô tả chi tiết vấn đề cần tư vấn..."
                                rows={6}
                                {...field}
                              />
                            </FormControl>
                            <FormDescription>
                              Tối thiểu 10 ký tự. Càng chi tiết càng giúp chúng tôi hỗ trợ tốt hơn.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Separator />

                      <div className="space-y-4">
                        <FormField
                          control={form.control}
                          name="newsletter"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value}
                                  onCheckedChange={field.onChange}
                                />
                              </FormControl>
                              <div className="space-y-1 leading-none">
                                <FormLabel>
                                  Đăng ký nhận thông tin sản phẩm mới
                                </FormLabel>
                                <FormDescription>
                                  Nhận thông báo về sản phẩm mới, khuyến mãi và tin tức sức khỏe.
                                </FormDescription>
                              </div>
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="terms"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                              <FormControl>
                                <Checkbox
                                  checked={field.value}
                                  onCheckedChange={field.onChange}
                                />
                              </FormControl>
                              <div className="space-y-1 leading-none">
                                <FormLabel>
                                  Tôi đồng ý với điều khoản sử dụng *
                                </FormLabel>
                                <FormDescription>
                                  Bằng việc gửi form này, bạn đồng ý với{' '}
                                  <a href="/privacy" className="text-primary-600 hover:underline">
                                    chính sách bảo mật
                                  </a>{' '}
                                  của chúng tôi.
                                </FormDescription>
                              </div>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full" 
                        size="lg"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Đang gửi...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-5 w-5" />
                            Gửi tin nhắn
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* Services & Additional Info */}
            <div className="space-y-8">
              {/* Services */}
              <Card className="border-0 shadow-lg glass-card">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900">
                    Dịch vụ của chúng tôi
                  </CardTitle>
                  <CardDescription>
                    Chúng tôi cung cấp các dịch vụ chăm sóc sức khỏe toàn diện
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {services.map((service, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="text-3xl">{service.icon}</div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">
                          {service.title}
                        </h4>
                        <p className="text-gray-600">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Contact */}
              <Card className="border-0 shadow-lg bg-primary-50 glass-card">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-primary-800">
                    Cần hỗ trợ gấp?
                  </CardTitle>
                  <CardDescription>
                    Liên hệ ngay với chúng tôi qua các kênh sau
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full" variant="default" asChild>
                    <a href="tel:0123456789">
                      <Phone className="mr-2 h-4 w-4" />
                      Gọi ngay: 0123 456 789
                    </a>
                  </Button>
                  <Button className="w-full" variant="outline" asChild>
                    <a href="mailto:info@pharmaweb.com">
                      <Mail className="mr-2 h-4 w-4" />
                      Email: info@pharmaweb.com
                    </a>
                  </Button>
                </CardContent>
              </Card>

              {/* Operating Hours */}
              <Card className="border-0 shadow-lg glass-card">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    Giờ làm việc
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Thứ 2 - Thứ 6</span>
                      <Badge variant="outline">8:00 - 22:00</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Thứ 7 - Chủ nhật</span>
                      <Badge variant="outline">8:00 - 20:00</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Hotline 24/7</span>
                      <Badge variant="default">Luôn sẵn sàng</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Tìm chúng tôi tại
            </h2>
            <p className="text-lg text-gray-600">
              Ghé thăm cửa hàng của chúng tôi để được tư vấn trực tiếp
            </p>
          </div>
          
          <Card className="border-0 shadow-lg overflow-hidden glass-card">
            <div className="bg-gray-200 h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">
                  Bản đồ sẽ được hiển thị tại đây
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  123 Đường ABC, Quận 1, TP.HCM
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
