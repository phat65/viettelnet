import type { Metadata } from 'next'
import Link from 'next/link'
import { Icon } from '@/components/ui/Icon'

export const metadata: Metadata = {
  title: 'Đăng ký thành công',
  description: 'Yêu cầu tư vấn của bạn đã được tiếp nhận.',
  robots: { index: false, follow: false },
}

export default function RegistrationSuccessPage() {
  return <section className="container registration-confirmation" aria-labelledby="registration-confirmation-title">
    <div className="registration-confirmation__card">
      <span className="registration-success-icon"><Icon name="check" width="28" height="28" /></span>
      <h1 id="registration-confirmation-title">Đã nhận đăng ký của bạn!</h1>
      <p>Cảm ơn bạn đã quan tâm đến dịch vụ Internet Viettel. Nhân viên tư vấn sẽ liên hệ qua số điện thoại bạn đã cung cấp để xác nhận thông tin và kiểm tra khả năng lắp đặt.</p>
      <p className="muted">Bạn không cần gửi lại yêu cầu.</p>
      <div className="registration-confirmation__actions">
        <Link className="button" href="/">Về trang chủ</Link>
        <Link className="button button--secondary" href="/internet">Xem các gói cước</Link>
      </div>
    </div>
  </section>
}
