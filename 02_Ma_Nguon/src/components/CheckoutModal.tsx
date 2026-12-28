import { useState } from 'react';
import { CheckCircle, Copy, PhoneCall, QrCode, X } from 'lucide-react';
import { auth } from '../lib/firebase';
import { useLanguage } from '../lib/i18n';
import type { PaymentConfig, TuitionOrder } from '../types';

interface CheckoutModalProps {
  open: boolean;
  order: TuitionOrder | null;
  paymentConfig: PaymentConfig | null;
  onClose: () => void;
  onOrderUpdated: (updated: TuitionOrder) => void;
  showToast: (msg: string, type?: 'success' | 'warning') => void;
}

export function CheckoutModal({
  open,
  order,
  paymentConfig,
  onClose,
  onOrderUpdated,
  showToast,
}: CheckoutModalProps) {
  const { t } = useLanguage();
  const [notifying, setNotifying] = useState(false);

  if (!open || !order) return null;

  const formatVnd = (n: number) => `${n.toLocaleString('vi-VN')} đ`;

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t(`Đã sao chép ${label}!`, `Copied ${label}!`));
    } catch {
      showToast(
        t('Không thể sao chép tự động, vui lòng bôi đen để chép.', 'Auto-copy unavailable, please copy manually.'),
        'warning'
      );
    }
  };

  const handleNotifyTransferred = async () => {
    const user = auth.currentUser;
    if (!user || notifying) return;
    setNotifying(true);
    try {
      const token = await user.getIdToken();
      const res = await fetch(`/api/orders/${encodeURIComponent(order.id)}/notify`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || t('Không thể gửi xác nhận chuyển khoản.', 'Failed to notify payment.'), 'warning');
        return;
      }
      onOrderUpdated(data);
      showToast(
        t(
          'Đã ghi nhận! NAHA EDU sẽ xác nhận thanh toán và kích hoạt khóa học trong giờ làm việc.',
          'Received! NAHA EDU will confirm payment and activate your course shortly.'
        )
      );
      onClose();
    } catch {
      showToast(t('Lỗi kết nối khi gửi xác nhận.', 'Network error while notifying payment.'), 'warning');
    } finally {
      setNotifying(false);
    }
  };

  const isConfigured = Boolean(
    paymentConfig?.configured && paymentConfig.bankBin && paymentConfig.accountNo && paymentConfig.accountName
  );

  const qrUrl = isConfigured
    ? `https://img.vietqr.io/image/${paymentConfig!.bankBin}-${paymentConfig!.accountNo}-compact2.png?amount=${order.amount}&addInfo=${encodeURIComponent(order.code)}&accountName=${encodeURIComponent(paymentConfig!.accountName || '')}`
    : '';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl relative animate-naha-fade my-8">
        <div className="h-1.5 w-full naha-tech-bar" />
        <div className="p-6 relative">
          <button
            type="button"
            aria-label={t('Đóng hộp thoại thanh toán', 'Close payment dialog')}
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <span className="text-xs font-bold uppercase text-[#2563EB] flex items-center gap-1.5">
            <QrCode className="h-4 w-4 text-[#06B6D4]" />{' '}
            {t('Thanh toán học phí trực tuyến (VietQR)', 'Online Tuition Payment (VietQR)')}
          </span>
          <h3 className="text-xl font-extrabold text-[#0F172A] mt-1">{order.courseTitle}</h3>
          <p className="text-2xl font-extrabold text-[#2563EB] mt-1">{formatVnd(order.amount)}</p>

          {isConfigured ? (
            <div className="mt-4 space-y-4">
              <div className="flex justify-center bg-slate-50 rounded-2xl p-4 border border-slate-200">
                <img
                  src={qrUrl}
                  alt={`Mã QR chuyển khoản học phí ${order.code}`}
                  className="w-56 h-auto rounded-xl shadow-sm bg-white"
                />
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">{t('Ngân hàng:', 'Bank:')}</span>
                  <span className="font-bold text-slate-900">{paymentConfig!.bankName}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">{t('Số tài khoản:', 'Account No:')}</span>
                  <button
                    type="button"
                    onClick={() => void handleCopy(paymentConfig!.accountNo || '', t('số tài khoản', 'account number'))}
                    className="font-mono font-bold text-[#1E3A8A] inline-flex items-center gap-1.5 hover:underline cursor-pointer"
                  >
                    {paymentConfig!.accountNo} <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">{t('Chủ tài khoản:', 'Account Name:')}</span>
                  <span className="font-bold text-slate-900">{paymentConfig!.accountName}</span>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200">
                  <span className="text-slate-500">{t('Nội dung CK:', 'Transfer Code:')}</span>
                  <button
                    type="button"
                    onClick={() => void handleCopy(order.code, t('nội dung chuyển khoản', 'transfer reference'))}
                    className="font-mono font-extrabold text-[#2563EB] bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200 inline-flex items-center gap-1.5 hover:bg-blue-100 cursor-pointer"
                  >
                    {order.code} <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
                {paymentConfig!.note && <p className="text-xs text-slate-500 pt-1">{paymentConfig!.note}</p>}
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                {t(
                  'Vui lòng giữ nguyên mã chuyển khoản để NAHA EDU kích hoạt khóa học nhanh nhất. Cần hỗ trợ gọi Hotline ',
                  'Please keep the exact transfer code for fast activation. Need help? Call Hotline '
                )}
                <a href="tel:0877952666" className="font-bold text-[#1E3A8A] underline">
                  0877 952 666
                </a>
                .
              </p>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  {t('Để sau', 'Later')}
                </button>
                {order.status === 'pending' && (
                  <button
                    type="button"
                    disabled={notifying}
                    onClick={() => void handleNotifyTransferred()}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-60 text-white font-bold px-5 py-2.5 text-sm transition cursor-pointer"
                  >
                    <CheckCircle className="h-4 w-4 text-[#06B6D4]" />
                    {notifying ? t('Đang gửi...', 'Sending...') : t('Tôi đã chuyển khoản', 'I Have Transferred')}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-2xl bg-cyan-50 border border-cyan-200 p-5 space-y-3 text-sm text-slate-900">
              <p className="font-bold">
                {t('Cổng chuyển khoản VietQR đang được cập nhật.', 'VietQR bank configuration is being updated.')}
              </p>
              <p className="text-xs leading-relaxed text-slate-600">
                {t(
                  `Đơn đăng ký mã ${order.code} của bạn đã được lưu trên hệ thống NAHA EDU. Vui lòng liên hệ trực tiếp Hotline tư vấn để được hướng dẫn đóng học phí nhanh nhất:`,
                  `Your order ${order.code} has been saved. Please contact our Hotline for quick tuition assistance:`
                )}
              </p>
              <a
                href="tel:0877952666"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] text-white font-bold px-4 py-2.5 text-sm"
              >
                <PhoneCall className="h-4 w-4 text-[#06B6D4]" /> 0877 952 666
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
