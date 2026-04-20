# Web Bán Quần Áo

Dự án website bán quần áo xây dựng bằng Next.js App Router, tập trung vào giao diện storefront hiện đại, mobile-first và dễ mở rộng.

## Mục tiêu dự án

- Xây dựng luồng mua hàng mock frontend đầy đủ.
- Ưu tiên trải nghiệm mobile trước, desktop sau.
- Tổ chức code theo route group và runbook để maintain nhanh bằng agent.

## Tính năng đã hoàn thành

- Trang chủ storefront với hero, danh sách sản phẩm và layout dùng chung.
- Đăng nhập demo với credential cố định: test123/test123.
- Trang chi tiết sản phẩm theo slug.
- Giỏ hàng mock frontend: thêm, tăng, giảm, xóa, tính tổng.
- Checkout mock: form người nhận, COD, tóm tắt đơn hàng.
- Trang đặt hàng thành công.
- Trang chi tiết đơn hàng mock sau checkout, trạng thái mặc định: Đang xử lý.

## Công nghệ sử dụng

- Next.js 16 (App Router)
- React 19
- TypeScript (strict)
- Tailwind CSS v4
- ESLint

## Cấu trúc route chính

- /: Trang chủ storefront
- /products/[slug]: Chi tiết sản phẩm
- /cart: Giỏ hàng
- /checkout: Thanh toán mock
- /checkout/success: Đặt hàng thành công
- /orders/[orderId]: Chi tiết đơn hàng mock
- /login: Đăng nhập demo

## Cài đặt và chạy dự án

Yêu cầu:

- Node.js 20+ (khuyến nghị dùng bản LTS)
- npm

Cài đặt dependencies:

```bash
npm install
```

Chạy môi trường development:

```bash
npm run dev
```

Mở trình duyệt tại địa chỉ:

- http://localhost:3000

## Script có sẵn

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Tài khoản đăng nhập demo

- Username: test123
- Password: test123

## Lưu trữ mock data

- Giỏ hàng được lưu trên localStorage.
- Đơn hàng mock sau checkout được lưu trên sessionStorage.

## Kiến trúc thư mục (rút gọn)

```text
src/ # mã nguồn chính của ứng dụng
	app/ # route, layout, page theo Next.js App Router
		(store)/ # nhóm route storefront (có header/footer)
			page.tsx
			cart/page.tsx
			checkout/page.tsx
			checkout/success/page.tsx
			orders/[orderId]/page.tsx
			products/[slug]/page.tsx
		(auth)/ # nhóm route auth (layout tối giản, tách biệt)
			login/page.tsx
	components/ # UI/component tái sử dụng
		layout/ # component bố cục như header, footer
	features/ # chia theo module nghiệp vụ
		cart/ # logic và thành phần liên quan giỏ hàng
	lib/ # helper, mock data, hàm dùng chung
		auth/mock-auth.ts
		cart.ts
		orders.ts
		products.ts
rules/ # runbook hướng dẫn maintain theo từng chức năng
	cart.md
	checkout.md
	login.md
	order-detail.md
	product-detail.md
```

## Giới hạn hiện tại

- Chưa có backend thật cho cart, checkout và order.
- Chưa đồng bộ cart theo tài khoản người dùng.
- Chưa có thanh toán online thật.
- Chưa có SEO metadata riêng cho từng sản phẩm.

## Hướng mở rộng tiếp theo

- Tích hợp backend tạo đơn và quản lý trạng thái đơn.
- Đồng bộ giỏ hàng theo tài khoản.
- Bổ sung SEO metadata cho product detail.
- Mở rộng biến thể size/màu theo nhu cầu kinh doanh.
