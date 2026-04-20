export default function Footer() {
  return (
    <footer className="mt-10 bg-black text-white">
      <div className="mx-auto max-w-360 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <section>
            <h3 className="text-lg font-semibold">Thông tin liên hệ</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li>Hotline: 0900 000 000</li>
              <li>Email: support@sandomoi.vn</li>
              <li>Địa chỉ: 123 Nguyễn Huệ, Quận 1, TP.HCM</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold">Chính sách cơ bản</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li>Chính sách giao hàng</li>
              <li>Chính sách đổi trả</li>
              <li>Chính sách bảo mật thông tin</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold">Link điều hướng</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              <li>
                <a className="transition hover:text-white" href="#san-pham">
                  Sản phẩm
                </a>
              </li>
              <li>
                <a className="transition hover:text-white" href="#bo-suu-tap">
                  Bộ sưu tập
                </a>
              </li>
              <li>
                <a className="transition hover:text-white" href="#faq">
                  Câu hỏi thường gặp
                </a>
              </li>
            </ul>
          </section>
        </div>

        <div className="mt-10 border-t border-white/20 pt-5 text-sm text-white/70">
          Copyright 2026 Sàn Đồ Mới. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
