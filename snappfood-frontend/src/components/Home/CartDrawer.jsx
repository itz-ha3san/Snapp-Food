import React, { useState, useEffect } from 'react';
import {
    X,
    ShoppingBag,
    Plus,
    Minus,
    CreditCard,
    Trash2,
    MessageSquare,
    AlertCircle,
    CheckCircle2
} from 'lucide-react';

const FREE_DELIVERY_THRESHOLD = 150000;
const BASE_DELIVERY_FEE = 25000;

export default function CartDrawer({
                                       isOpen,
                                       onClose,
                                       cart = [],
                                       restaurant,
                                       onAdd,
                                       onRemove,
                                       user,
                                       onOpenAuth,
                                       onGoToCheckout
                                   }) {
    const [couponCode, setCouponCode] = useState('');
    const [isCouponApplied, setIsCouponApplied] = useState(false);
    const [couponDiscount, setCouponDiscount] = useState(0);
    const [couponFeedback, setCouponFeedback] = useState({ type: '', text: '' });
    const [itemNotes, setItemNotes] = useState({});
    const [activeNoteId, setActiveNoteId] = useState(null);

    const totalItemsCount = cart.reduce((acc, item) => acc + item.count, 0);
    const itemsPrice = cart.reduce((acc, item) => acc + item.price * item.count, 0);
    const isCartEmpty = cart.length === 0;

    // اصلاح باگ محاسبه هزینه ارسال در سفارش‌های واجد ارسال رایگان
    const isFreeDelivery = itemsPrice >= FREE_DELIVERY_THRESHOLD;
    const effectiveDeliveryFee = isCartEmpty || isFreeDelivery ? 0 : BASE_DELIVERY_FEE;
    const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - itemsPrice);
    const finalPrice = Math.max(0, itemsPrice + effectiveDeliveryFee - couponDiscount);

    useEffect(() => {
        if (!isOpen) return;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    const handleApplyCoupon = (e) => {
        e.preventDefault();
        const code = couponCode.trim().toUpperCase();
        if (!code) {
            setCouponFeedback({ type: 'error', text: 'کد تخفیف را وارد کنید.' });
            return;
        }

        if (code === 'SNAP20') {
            setCouponDiscount(20000);
            setIsCouponApplied(true);
            setCouponFeedback({ type: 'success', text: 'کد تخفیف ۲۰٬۰۰۰ تومانی اعمال شد.' });
        } else {
            setCouponFeedback({ type: 'error', text: 'کد تخفیف معتبر نیست. (کد تست: SNAP20)' });
        }
    };

    const handleRemoveItemCompletely = (item) => {
        for (let i = 0; i < item.count; i += 1) {
            onRemove(item.id);
        }
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            dir="rtl"
        >
            <div className="fixed inset-0 bg-ink/60" onClick={onClose} />

            <aside className="relative z-10 h-full w-full sm:w-[430px] bg-surface border-r-2 border-ink flex flex-col">
                {/* هدر */}
                <div className="p-4 border-b-2 border-ink flex items-center justify-between bg-canvas shrink-0">
                    <div className="flex items-center gap-2.5">
                        <ShoppingBag size={20} className="text-accent" aria-hidden="true" />
                        <h2 id="cart-drawer-title" className="font-black text-base text-ink">
                            سبد خرید ({totalItemsCount})
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="بستن سبد خرید"
                        className="min-w-[44px] min-h-[44px] rounded-lg border-2 border-ink bg-surface hover:bg-surface-muted flex items-center justify-center text-ink"
                    >
                        <X size={18} aria-hidden="true" />
                    </button>
                </div>

                {/* وضعیت ارسال رایگان */}
                {!isCartEmpty && (
                    <div className="px-4 py-2.5 border-b-2 border-ink bg-mustard/25 text-xs font-extrabold text-ink text-center">
                        {isFreeDelivery ? (
                            <span className="text-success">ارسال این سفارش رایگان شد.</span>
                        ) : (
                            <span>
                                <strong className="text-accent">{remainingForFreeDelivery.toLocaleString()} تومان</strong> تا ارسال رایگان باقی مانده است.
                            </span>
                        )}
                    </div>
                )}

                {/* لیست آیتم‌ها */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-canvas">
                    {isCartEmpty ? (
                        <div className="h-full flex flex-col items-center justify-center text-center space-y-2 py-12">
                            <ShoppingBag size={32} className="text-ink-muted" aria-hidden="true" />
                            <p className="text-sm font-black text-ink">سبد خرید شما خالی است.</p>
                            <p className="text-xs font-bold text-ink-muted">
                                از منوی رستوران غذای دلخواهت را اضافه کن.
                            </p>
                        </div>
                    ) : (
                        <>
                            {restaurant && (
                                <div className="bg-surface border-2 border-ink rounded-lg px-3.5 py-2.5 text-xs font-black text-ink">
                                    رستوران: {restaurant.name}
                                </div>
                            )}

                            {cart.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-surface border-2 border-ink rounded-lg p-3.5 space-y-3 shadow-[2px_2px_0_#111111]"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-start gap-3 min-w-0">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                width="56"
                                                height="56"
                                                className="w-14 h-14 rounded-md object-cover border-2 border-ink shrink-0 bg-surface-muted"
                                            />
                                            <div className="min-w-0">
                                                <h3 className="font-black text-xs text-ink truncate">
                                                    {item.name}
                                                </h3>
                                                <p className="text-xs font-extrabold text-accent mt-1">
                                                    {(item.price * item.count).toLocaleString()} تومان
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-end gap-2 shrink-0">
                                            <div className="flex items-center gap-1 bg-canvas border-2 border-ink rounded-md p-0.5">
                                                <button
                                                    type="button"
                                                    onClick={() => onAdd(item)}
                                                    aria-label={`افزایش تعداد ${item.name}`}
                                                    className="w-7 h-7 flex items-center justify-center rounded bg-ink text-white"
                                                >
                                                    <Plus size={12} aria-hidden="true" />
                                                </button>
                                                <span className="font-mono font-bold text-xs w-5 text-center text-ink">
                                                    {item.count}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => onRemove(item.id)}
                                                    aria-label={`کاهش تعداد ${item.name}`}
                                                    className="w-7 h-7 flex items-center justify-center rounded bg-surface border border-ink text-ink"
                                                >
                                                    <Minus size={12} aria-hidden="true" />
                                                </button>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => handleRemoveItemCompletely(item)}
                                                aria-label={`حذف کامل ${item.name} از سبد`}
                                                className="text-ink-muted hover:text-accent p-1"
                                            >
                                                <Trash2 size={14} aria-hidden="true" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* یادداشت آیتم */}
                                    <div className="pt-2 border-t border-surface-muted">
                                        {activeNoteId === item.id ? (
                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    placeholder="یادداشت برای آشپزخانه..."
                                                    value={itemNotes[item.id] || ''}
                                                    onChange={(e) =>
                                                        setItemNotes({ ...itemNotes, [item.id]: e.target.value })
                                                    }
                                                    className="flex-1 bg-canvas border-2 border-ink rounded-md px-2.5 py-1.5 text-xs font-bold text-ink"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setActiveNoteId(null)}
                                                    className="bg-ink text-white text-xs font-black px-3 rounded-md"
                                                >
                                                    ثبت
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => setActiveNoteId(item.id)}
                                                className="text-[11px] font-bold text-ink-muted hover:text-accent inline-flex items-center gap-1.5"
                                            >
                                                <MessageSquare size={12} aria-hidden="true" />
                                                <span>
                                                    {itemNotes[item.id]
                                                        ? `یادداشت: ${itemNotes[item.id]}`
                                                        : 'افزودن یادداشت'}
                                                </span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </>
                    )}
                </div>

                {/* فوتر مالی */}
                {!isCartEmpty && (
                    <div className="p-4 border-t-2 border-ink bg-surface space-y-4 shrink-0">
                        <form onSubmit={handleApplyCoupon} className="space-y-2">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="کد تخفیف (تست: SNAP20)"
                                    value={couponCode}
                                    disabled={isCouponApplied}
                                    onChange={(e) => setCouponCode(e.target.value)}
                                    className="flex-1 bg-canvas border-2 border-ink rounded-lg px-3 py-2 text-xs font-bold text-ink uppercase disabled:opacity-50"
                                />
                                <button
                                    type="submit"
                                    disabled={isCouponApplied}
                                    className="kitchen-btn bg-ink text-white text-xs font-black px-4 min-h-[42px] disabled:opacity-40"
                                >
                                    {isCouponApplied ? 'اعمال شد' : 'اعمال'}
                                </button>
                            </div>
                            {couponFeedback.text && (
                                <p
                                    role={couponFeedback.type === 'error' ? 'alert' : 'status'}
                                    className={`text-[11px] font-bold flex items-center gap-1.5 ${
                                        couponFeedback.type === 'error' ? 'text-accent' : 'text-success'
                                    }`}
                                >
                                    {couponFeedback.type === 'error' ? (
                                        <AlertCircle size={13} aria-hidden="true" />
                                    ) : (
                                        <CheckCircle2 size={13} aria-hidden="true" />
                                    )}
                                    <span>{couponFeedback.text}</span>
                                </p>
                            )}
                        </form>

                        <div className="space-y-1.5 text-xs font-bold text-ink-muted border-b-2 border-surface-muted pb-3">
                            <div className="flex justify-between">
                                <span>جمع غذاها</span>
                                <span className="text-ink">{itemsPrice.toLocaleString()} تومان</span>
                            </div>
                            <div className="flex justify-between">
                                <span>هزینه ارسال</span>
                                <span className={isFreeDelivery ? 'text-success font-black' : 'text-ink'}>
                                    {isFreeDelivery ? 'رایگان' : `${effectiveDeliveryFee.toLocaleString()} تومان`}
                                </span>
                            </div>
                            {couponDiscount > 0 && (
                                <div className="flex justify-between text-success font-black">
                                    <span>تخفیف</span>
                                    <span>{couponDiscount.toLocaleString()} - تومان</span>
                                </div>
                            )}
                        </div>

                        <div className="flex items-center justify-between text-sm font-black text-ink">
                            <span>مبلغ قابل پرداخت</span>
                            <span className="text-base text-accent">{finalPrice.toLocaleString()} تومان</span>
                        </div>

                        {user ? (
                            <button
                                type="button"
                                onClick={() => onGoToCheckout && onGoToCheckout({ notes: itemNotes, discount: couponDiscount })}
                                className="kitchen-btn w-full bg-accent hover:bg-accent-hover text-white font-black text-xs py-3.5 min-h-[48px] flex items-center justify-center gap-2"
                            >
                                <CreditCard size={16} aria-hidden="true" />
                                <span>ادامه و تسویه حساب</span>
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={onOpenAuth}
                                className="kitchen-btn w-full bg-ink text-white font-black text-xs py-3.5 min-h-[48px]"
                            >
                                ورود به حساب برای ثبت سفارش
                            </button>
                        )}
                    </div>
                )}
            </aside>
        </div>
    );
}