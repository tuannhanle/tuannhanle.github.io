'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { 
  Pill, Star, ShoppingCart, Heart, Filter, Search, Grid, List,
  SlidersHorizontal, ChevronDown, Package, Truck, Shield, ArrowRight
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

export default function ProductsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('popular')
  const [priceRange, setPriceRange] = useState([0, 1000000])
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  const categories = [
    'Tất cả dịch vụ',
    'Dược phẩm lâm sàng',
    'Viết nội dung y tế',
    'Tài liệu lâm sàng',
    'Giáo dục bệnh nhân',
    'Nghiên cứu dược phẩm',
    'Tư vấn quốc tế'
  ]

  const brands = ['FDA', 'EMA', 'WHO', 'ISO', 'GMP', 'GLP']
  const sortOptions = [
    { value: 'popular', label: 'Phổ biến nhất' },
    { value: 'newest', label: 'Mới nhất' },
    { value: 'price-low', label: 'Giá thấp → cao' },
    { value: 'price-high', label: 'Giá cao → thấp' },
    { value: 'rating', label: 'Đánh giá cao nhất' }
  ]

  const products = [
    {
      id: 1,
      name: 'Tư vấn dược phẩm lâm sàng',
      slug: 'clinical-pharmacy',
      category: 'Dược phẩm lâm sàng',
      price: '2,500,000',
      originalPrice: '3,000,000',
      rating: 4.8,
      reviews: 156,
      image: '💊',
      description: 'Tư vấn thuốc và đánh giá tương tác dược phẩm chuyên nghiệp',
      inStock: true,
      bestseller: true
    },
    {
      id: 2,
      name: 'Viết nội dung y tế SEO',
      slug: 'content-writing',
      category: 'Viết nội dung y tế',
      price: '1,800,000',
      originalPrice: '2,200,000',
      rating: 4.9,
      reviews: 89,
      image: '✍️',
      description: 'Nội dung y tế dựa trên bằng chứng khoa học, tối ưu SEO',
      inStock: true,
      bestseller: false
    },
    {
      id: 3,
      name: 'Hướng dẫn điều trị quốc tế',
      slug: 'clinical-guidelines',
      category: 'Tài liệu lâm sàng',
      price: '4,500,000',
      originalPrice: '5,000,000',
      rating: 4.7,
      reviews: 234,
      image: '📋',
      description: 'Hướng dẫn điều trị và tài liệu y tế đa ngôn ngữ',
      inStock: true,
      bestseller: true
    },
    {
      id: 4,
      name: 'Tài liệu giáo dục bệnh nhân',
      slug: 'patient-education',
      category: 'Giáo dục bệnh nhân',
      price: '3,200,000',
      originalPrice: null,
      rating: 4.6,
      reviews: 67,
      image: '📚',
      description: 'Tài liệu giáo dục bệnh nhân đa ngôn ngữ, dễ hiểu',
      inStock: false,
      bestseller: false
    },
    {
      id: 5,
      name: 'Nghiên cứu dược phẩm',
      slug: 'pharma-research',
      category: 'Nghiên cứu dược phẩm',
      price: '5,500,000',
      originalPrice: '6,000,000',
      rating: 4.5,
      reviews: 123,
      image: '🔬',
      description: 'Nghiên cứu và phát triển dược phẩm mới',
      inStock: true,
      bestseller: false
    },
    {
      id: 6,
      name: 'Tư vấn quốc tế',
      slug: 'international-consulting',
      category: 'Tư vấn quốc tế',
      price: '8,000,000',
      originalPrice: '9,000,000',
      rating: 4.8,
      reviews: 98,
      image: '🌍',
      description: 'Tư vấn dược phẩm và y tế quốc tế',
      inStock: true,
      bestseller: true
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
              💊 Sản phẩm chất lượng
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Kho dược phẩm đa dạng
            </h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Khám phá hơn 500+ sản phẩm dược phẩm chất lượng cao được chứng nhận 
              bởi Bộ Y tế, đáp ứng mọi nhu cầu chăm sóc sức khỏe của bạn.
            </p>
          </div>
        </div>
      </section>

      {/* Enhanced Filters & Search */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Tìm kiếm thuốc, vitamin, thực phẩm chức năng..."
                className="pl-10 pr-4 py-3 text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Categories */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category, index) => (
                <Button
                  key={index}
                  variant={index === 0 ? "default" : "outline"}
                  size="sm"
                  className={index === 0 ? "" : "hover:bg-primary-50"}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* View Toggle & Sort */}
            <div className="flex items-center gap-4">
              <div className="flex items-center border rounded-lg p-1">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sắp xếp theo" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Mobile Filter Button */}
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">
                    <SlidersHorizontal className="w-4 h-4 mr-2" />
                    Bộ lọc
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80">
                  <SheetHeader>
                    <SheetTitle>Bộ lọc sản phẩm</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6 space-y-6">
                    {/* Mobile Filter Content */}
                    <div>
                      <h3 className="font-semibold mb-3">Khoảng giá</h3>
                      <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        max={1000000}
                        step={10000}
                        className="mb-2"
                      />
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>{priceRange[0].toLocaleString()}₫</span>
                        <span>{priceRange[1].toLocaleString()}₫</span>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h3 className="font-semibold mb-3">Thương hiệu</h3>
                      <div className="space-y-2">
                        {brands.map((brand) => (
                          <div key={brand} className="flex items-center space-x-2">
                            <Checkbox
                              id={brand}
                              checked={selectedBrands.includes(brand)}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setSelectedBrands([...selectedBrands, brand])
                                } else {
                                  setSelectedBrands(selectedBrands.filter(b => b !== brand))
                                }
                              }}
                            />
                            <label htmlFor={brand} className="text-sm font-medium">
                              {brand}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            <p className="text-gray-600">
              Hiển thị {products.length} sản phẩm
            </p>
          </div>
        </div>
      </section>

      {/* Products Display */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={viewMode} onValueChange={(value) => setViewMode(value as 'grid' | 'list')}>
            <TabsContent value="grid">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                  <Card key={product.id} className="group hover:shadow-xl transition-all duration-300 border-0 glass-card">
                    <CardHeader className="relative pb-4">
                      {product.bestseller && (
                        <Badge className="absolute top-3 left-3 bg-red-500 hover:bg-red-600 z-10">
                          Bán chạy
                        </Badge>
                      )}
                      {!product.inStock && (
                        <Badge variant="secondary" className="absolute top-3 right-3 z-10">
                          Hết hàng
                        </Badge>
                      )}
                      
                      <div className="text-5xl text-center mb-4 group-hover:scale-110 transition-transform">
                        {product.image}
                      </div>
                      
                      <CardTitle className="text-base font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                        <Link href={`/services/${product.slug}`} className="hover:underline">
                          {product.name}
                        </Link>
                      </CardTitle>
                      
                      <Badge variant="outline" className="w-fit text-xs mt-2">
                        {product.category}
                      </Badge>
                    </CardHeader>

                    <CardContent className="space-y-3">
                      <CardDescription className="text-sm text-gray-600 line-clamp-2">
                        {product.description}
                      </CardDescription>

                      {/* Rating */}
                      <div className="flex items-center space-x-1">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < Math.floor(product.rating)
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-600">
                          ({product.reviews})
                        </span>
                      </div>

                      {/* Price */}
                      <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold text-primary-600">
                          {product.price}₫
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-gray-500 line-through">
                            {product.originalPrice}₫
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <Button 
                          size="sm"
                          className="flex-1 text-xs"
                          asChild
                        >
                          <Link href={`/services/${product.slug}`}>
                            <ArrowRight className="w-3 h-3 mr-1" />
                            Chi tiết
                          </Link>
                        </Button>
                        <Button variant="outline" size="sm">
                          <Heart className="w-3 h-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="list">
              <div className="space-y-4">
                {products.map((product) => (
                  <Card key={product.id} className="hover:shadow-lg transition-all duration-300 glass-card">
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row gap-6">
                        {/* Product Image */}
                        <div className="flex-shrink-0">
                          <div className="w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center bg-gray-50 rounded-lg">
                            <span className="text-4xl sm:text-5xl">{product.image}</span>
                          </div>
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 space-y-3">
                          <div className="flex flex-wrap items-start gap-2">
                            <CardTitle className="text-lg font-semibold text-gray-900 flex-1">
                              {product.name}
                            </CardTitle>
                            <div className="flex gap-2">
                              {product.bestseller && (
                                <Badge className="bg-red-500 hover:bg-red-600">
                                  Bán chạy
                                </Badge>
                              )}
                              {!product.inStock && (
                                <Badge variant="secondary">
                                  Hết hàng
                                </Badge>
                              )}
                            </div>
                          </div>

                          <Badge variant="outline" className="w-fit">
                            {product.category}
                          </Badge>

                          <CardDescription className="text-gray-600">
                            {product.description}
                          </CardDescription>

                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < Math.floor(product.rating)
                                      ? 'text-yellow-400 fill-current'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                              <span className="text-sm text-gray-600 ml-1">
                                {product.rating} ({product.reviews} đánh giá)
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Price & Actions */}
                        <div className="flex flex-col items-end space-y-3 min-w-fit">
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary-600">
                              {product.price}₫
                            </div>
                            {product.originalPrice && (
                              <div className="text-sm text-gray-500 line-through">
                                {product.originalPrice}₫
                              </div>
                            )}
                          </div>

                          <div className="flex gap-2">
                            <Button 
                              disabled={!product.inStock}
                              className="min-w-[120px]"
                            >
                              <ShoppingCart className="w-4 h-4 mr-2" />
                              {product.inStock ? 'Thêm vào giỏ' : 'Hết hàng'}
                            </Button>
                            <Button variant="outline" size="icon">
                              <Heart className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between mt-12 gap-4">
            <p className="text-gray-600">
              Hiển thị 1-{products.length} của 500+ sản phẩm
            </p>
            <div className="flex items-center space-x-2">
              <Button variant="outline" disabled>
                Trước
              </Button>
              <Button variant="default">1</Button>
              <Button variant="outline">2</Button>
              <Button variant="outline">3</Button>
              <span className="px-2">...</span>
              <Button variant="outline">50</Button>
              <Button variant="outline">
                Sau
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Cần tư vấn chọn sản phẩm?
          </h2>
          <p className="text-lg text-primary-100 mb-8 max-w-2xl mx-auto">
            Đội ngũ dược sĩ chuyên nghiệp của chúng tôi sẵn sàng tư vấn miễn phí 
            để giúp bạn chọn được sản phẩm phù hợp nhất.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-primary-600 hover:bg-gray-100"
              asChild
            >
              <Link href="/contact">
                Tư vấn miễn phí
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-primary-600"
              asChild
            >
              <Link href="tel:0123456789">
                Gọi ngay: 0123 456 789
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
