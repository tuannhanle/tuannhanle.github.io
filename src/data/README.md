# Hệ thống Quản lý Nội dung JSON

Hệ thống này cho phép quản lý tất cả nội dung của website thông qua các file JSON static, giúp dễ dàng cập nhật và bảo trì nội dung mà không cần thay đổi code.

## Cấu trúc thư mục

```
src/data/
├── README.md
├── homepage.json          # Nội dung trang chủ
├── footer.json           # Nội dung Footer component
├── header.json           # Nội dung Header component
├── portfolio.json        # Nội dung trang Portfolio
├── blog.json             # Nội dung trang Blog
├── clinical-pharmacy.json # Nội dung trang dịch vụ Clinical Pharmacy
└── content-writing.json  # Nội dung trang dịch vụ Content Writing
```

## Cách sử dụng

### 1. Import dữ liệu trong component

```typescript
import { getHomepageData, getFooterData, getHeaderData } from '@/lib/data'

// Trong component
const HomePage = () => {
  const data = getHomepageData()
  
  return (
    <div>
      <h1>{data.hero.title}</h1>
      <p>{data.hero.description}</p>
    </div>
  )
}
```

### 2. Các function có sẵn

- `getHomepageData()` - Lấy dữ liệu trang chủ
- `getFooterData()` - Lấy dữ liệu Footer
- `getHeaderData()` - Lấy dữ liệu Header
- `getPortfolioData()` - Lấy dữ liệu Portfolio
- `getBlogData()` - Lấy dữ liệu Blog
- `getClinicalPharmacyData()` - Lấy dữ liệu Clinical Pharmacy
- `getContentWritingData()` - Lấy dữ liệu Content Writing

### 3. Helper functions

```typescript
// Lấy bài viết blog theo slug
const post = getBlogPost('diabetes-treatment-trends-2024')

// Lấy dự án portfolio theo category
const projects = getPortfolioProjects('clinical')

// Lấy bài viết blog với filter
const posts = getBlogPosts('clinical', 'tiểu đường')
```

## Cập nhật nội dung

### Thêm nội dung mới

1. Mở file JSON tương ứng
2. Thêm dữ liệu theo cấu trúc đã định nghĩa
3. Lưu file
4. Dữ liệu sẽ tự động được load trong component

### Ví dụ thêm bài viết blog mới

```json
{
  "id": 7,
  "title": "Bài viết mới",
  "slug": "bai-viet-moi",
  "excerpt": "Mô tả ngắn về bài viết",
  "content": "Nội dung chi tiết...",
  "image": "🩺",
  "category": "clinical",
  "tags": ["Tag1", "Tag2"],
  "author": "Dr. Sarah Johnson",
  "date": "2024-01-20",
  "readTime": "5 phút",
  "featured": false,
  "views": 0,
  "likes": 0
}
```

## TypeScript Support

Tất cả các interface TypeScript đã được định nghĩa trong `src/lib/data.ts`:

- `HomepageData`
- `FooterData`
- `HeaderData`
- `PortfolioData`
- `BlogData`
- `ClinicalPharmacyData`
- `ContentWritingData`

## Lợi ích

1. **Dễ bảo trì**: Nội dung được tách riêng khỏi code
2. **Cập nhật nhanh**: Chỉ cần sửa file JSON
3. **Type Safety**: Hỗ trợ TypeScript đầy đủ
4. **Tái sử dụng**: Dữ liệu có thể được sử dụng ở nhiều nơi
5. **Quản lý tập trung**: Tất cả nội dung ở một nơi

## Lưu ý

- Đảm bảo cấu trúc JSON đúng với interface đã định nghĩa
- Sử dụng UTF-8 encoding cho các ký tự tiếng Việt
- Backup dữ liệu trước khi thay đổi lớn
- Test kỹ sau khi cập nhật nội dung
