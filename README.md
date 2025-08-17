# PharmaWeb - Website Tĩnh Next.js

Một website tĩnh được xây dựng với Next.js 14, TypeScript và Tailwind CSS dành cho ngành dược phẩm.

## ✨ Tính năng

- 🚀 **Next.js 14** với App Router
- 📱 **Responsive Design** - Tối ưu cho mọi thiết bị
- 🎨 **Tailwind CSS** - Styling hiện đại và linh hoạt
- 🔧 **TypeScript** - Type safety và developer experience tốt hơn
- 📦 **Static Export** - Có thể deploy lên bất kỳ hosting nào
- ⚡ **Performance** - Tối ưu tốc độ tải trang
- 🎭 **Animation** - Hiệu ứng mượt mà và chuyên nghiệp
- 🌟 **Modern UI** - Giao diện đẹp mắt và thân thiện

## 🛠 Công nghệ sử dụng

- [Next.js 14](https://nextjs.org/) - React Framework
- [TypeScript](https://www.typescriptlang.org/) - Language
- [Tailwind CSS](https://tailwindcss.com/) - CSS Framework
- [Lucide React](https://lucide.dev/) - Icon Library
- [ESLint](https://eslint.org/) - Code Linting

## 🚀 Cài đặt và chạy

### Yêu cầu hệ thống

- Node.js 18.0 hoặc cao hơn
- npm hoặc yarn

### Cài đặt

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd pharma-web
   ```

2. **Cài đặt dependencies**
   ```bash
   npm install
   # hoặc
   yarn install
   ```

3. **Chạy development server**
   ```bash
   npm run dev
   # hoặc
   yarn dev
   ```

4. **Mở trình duyệt**
   
   Truy cập [http://localhost:3000](http://localhost:3000) để xem kết quả.

## 📦 Build và Deploy

### Build cho production

```bash
npm run build
# hoặc
yarn build
```

### Export static files

```bash
npm run export
# hoặc
yarn export
```

Các file static sẽ được tạo trong thư mục `dist/`.

### Deploy

Website có thể được deploy lên:

- **Vercel** (khuyến nghị cho Next.js)
- **Netlify**
- **GitHub Pages**
- **AWS S3**
- **Nginx/Apache** (bất kỳ web server nào)

#### Deploy lên Vercel

1. Cài đặt Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

#### Deploy lên Netlify

1. Build project:
   ```bash
   npm run build
   ```

2. Upload thư mục `dist/` lên Netlify

## 📁 Cấu trúc thư mục

```
pharma-web/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Home page
│   └── components/
│       ├── Header.tsx           # Header component
│       └── Footer.tsx           # Footer component
├── public/                      # Static assets
├── next.config.js              # Next.js configuration
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
├── package.json                # Dependencies
└── README.md                   # Documentation
```

## 🎨 Customization

### Thay đổi màu sắc

Chỉnh sửa file `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        // Màu chính của website
        500: '#3b82f6',
        600: '#2563eb',
        // ...
      },
      secondary: {
        // Màu phụ
        500: '#22c55e',
        600: '#16a34a',
        // ...
      }
    }
  }
}
```

### Thêm trang mới

1. Tạo file trong `src/app/`:
   ```typescript
   // src/app/about/page.tsx
   export default function About() {
     return (
       <div>
         <h1>Về chúng tôi</h1>
       </div>
     )
   }
   ```

2. Thêm link vào navigation trong `Header.tsx`

### Thêm component mới

Tạo file trong `src/components/`:

```typescript
// src/components/Card.tsx
interface CardProps {
  title: string
  description: string
}

export default function Card({ title, description }: CardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}
```

## 📝 Scripts có sẵn

- `npm run dev` - Chạy development server
- `npm run build` - Build cho production
- `npm run start` - Chạy production server
- `npm run export` - Export static files
- `npm run lint` - Chạy ESLint
- `npm run type-check` - Kiểm tra TypeScript

## 🐛 Troubleshooting

### Lỗi build

1. **Clear cache:**
   ```bash
   rm -rf .next node_modules
   npm install
   ```

2. **Kiểm tra TypeScript errors:**
   ```bash
   npm run type-check
   ```

### Lỗi styles

1. **Rebuild Tailwind:**
   ```bash
   npm run dev
   ```

2. **Kiểm tra Tailwind config**

## 📞 Hỗ trợ

Nếu bạn gặp vấn đề hoặc có câu hỏi:

1. Kiểm tra [Next.js Documentation](https://nextjs.org/docs)
2. Xem [Tailwind CSS Documentation](https://tailwindcss.com/docs)
3. Tạo issue trên repository

## 📄 License

This project is licensed under the MIT License.

---

⭐ **Nếu project này hữu ích, hãy cho một star nhé!**
