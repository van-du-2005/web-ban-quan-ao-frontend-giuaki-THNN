# Web Ban Quan Ao

Du an website ban quan ao xay dung bang Next.js App Router, tap trung vao giao dien storefront hien dai, mobile-first va de mo rong.

## Muc tieu du an

- Xay dung luong mua hang mock frontend day du.
- Uu tien trai nghiem mobile truoc, desktop sau.
- To chuc code theo route group va runbook de maintain nhanh bang agent.

## Tinh nang da hoan thanh

- Trang chu storefront voi hero, danh sach san pham va layout dung chung.
- Dang nhap demo voi credential co dinh: test123/test123.
- Trang chi tiet san pham theo slug.
- Gio hang mock frontend: them, tang, giam, xoa, tinh tong.
- Checkout mock: form nguoi nhan, COD, tom tat don hang.
- Trang dat hang thanh cong.
- Trang chi tiet don hang mock sau checkout, trang thai mac dinh: Dang xu ly.

## Cong nghe su dung

- Next.js 16 (App Router)
- React 19
- TypeScript (strict)
- Tailwind CSS v4
- ESLint

## Cau truc route chinh

- /: Trang chu storefront
- /products/[slug]: Chi tiet san pham
- /cart: Gio hang
- /checkout: Thanh toan mock
- /checkout/success: Dat hang thanh cong
- /orders/[orderId]: Chi tiet don hang mock
- /login: Dang nhap demo

## Cai dat va chay du an

Yeu cau:

- Node.js 20+ (khuyen nghi dung ban LTS)
- npm

Cai dat dependencies:

```bash
npm install
```

Chay moi truong development:

```bash
npm run dev
```

Mo trinh duyet tai dia chi:

- http://localhost:3000

## Script co san

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Tai khoan dang nhap demo

- Username: test123
- Password: test123

## Luu tru mock data

- Gio hang duoc luu tren localStorage.
- Don hang mock sau checkout duoc luu tren sessionStorage.

## Kien truc thu muc (rut gon)

```text
src/ # ma nguon chinh cua ung dung
	app/ # route, layout, page theo Next.js App Router
		(store)/ # nhom route storefront (co header/footer)
			page.tsx
			cart/page.tsx
			checkout/page.tsx
			checkout/success/page.tsx
			orders/[orderId]/page.tsx
			products/[slug]/page.tsx
		(auth)/ # nhom route auth (layout toi gian, tach biet)
			login/page.tsx
	components/ # UI/component tai su dung
		layout/ # component bo cuc nhu header, footer
	features/ # chia theo module nghiep vu
		cart/ # logic va thanh phan lien quan gio hang
	lib/ # helper, mock data, ham dung chung
		auth/mock-auth.ts
		cart.ts
		orders.ts
		products.ts
```

## Gioi han hien tai

- Chua co backend that cho cart, checkout va order.
- Chua dong bo cart theo tai khoan nguoi dung.
- Chua co thanh toan online that.
- Chua co SEO metadata rieng cho tung san pham.

## Huong mo rong tiep theo

- Tich hop backend tao don va quan ly trang thai don.
- Dong bo gio hang theo tai khoan.
- Bo sung SEO metadata cho product detail.
- Mo rong bien the size/mau theo nhu cau kinh doanh.
