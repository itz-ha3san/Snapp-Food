import React, { useState, useMemo, useEffect } from 'react';
import {
    ArrowRight,
    Star,
    Clock,
    Plus,
    Minus,
    ShoppingBag,
    Bike,
    Store,
    Info,
    X
} from 'lucide-react';
import { RESTAURANT_MENUS } from '../data/menuData.js';

const MENU_TABS = [
    { id: 'all', label: 'همه منو' },
    { id: 'main', label: 'غذای اصلی' },
    { id: 'starter', label: 'پیش‌غذا' },
    { id: 'drink', label: 'نوشیدنی' }
];

export default function RestaurantMenu({
                                           restaurant,
                                           onBack,
                                           cart = [],
                                           onAddToCart,
                                           onRemoveFromCart,
                                           onCartOpen
                                       }) {
    const [activeTab, setActiveTab] = useState('all');
    const [deliveryMethod, setDeliveryMethod] = useState('delivery');
    const [showInfoModal, setShowInfoModal] = useState(false);
    const [selectedFood, setSelectedFood] = useState(null);

    const categoryKey = restaurant?.categories?.[0] || 'pizza';
    const currentMenu = RESTAURANT_MENUS[categoryKey] || RESTAURANT_MENUS.pizza;

    const filteredMenu = useMemo(() => {
        if (activeTab === 'all') return currentMenu;
        return currentMenu.filter((food) => food.type === activeTab);
    }, [activeTab, currentMenu]);

    useEffect(() => {
        if (!selectedFood && !showInfoModal) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setSelectedFood(null);
                setShowInfoModal(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedFood, showInfoModal]);

    const totalCount = cart.reduce((acc, item) => acc + item.count, 0);
    const totalPrice = cart.reduce((acc, item) => acc + item.price * item.count, 0);
    const deliveryFee = deliveryMethod === 'delivery' ? (restaurant?.deliveryFee || 25000) : 0;
    const selectedFoodCartItem = selectedFood ? cart.find((i) => i.id === selectedFood.id) : null;

    return (
        <main className="min-h-screen bg-canvas text-ink pb-28" dir="rtl">
            {/* نوار بازگشت و دسترسی سریع */}
            <div className="bg-surface border-b-2 border-ink sticky top-20 z-30">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
                    <button
                        type="button"
                        onClick={onBack}
                        className="kitchen-btn bg-canvas hover:bg-surface-muted text-ink text-xs font-black px-4 py-2 min-h-[44px] flex items-center gap-2"
                    >
                        <ArrowRight size={16} aria-hidden="true" />
                        <span>بازگشت به رستوران‌ها</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setShowInfoModal(true)}
                        className="kitchen-btn bg-surface hover:bg-surface-muted text-ink text-xs font-black px-4 py-2 min-h-[44px] flex items-center gap-2"
                    >
                        <Info size={15} className="text-accent" aria-hidden="true" />
                        <span>اطلاعات رستوران</span>
                    </button>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
                {/* هدر مشخصات رستوران */}
                <section className="kitchen-card p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-7 flex items-center gap-4">
                        <img
                            src={restaurant?.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200'}
                            alt={restaurant?.name || 'تصویر رستوران'}
                            width="96"
                            height="96"
                            className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg object-cover border-2 border-ink shrink-0 bg-surface-muted"
                        />
                        <div className="space-y-2 min-w-0">
                            <span className="font-mono text-[11px] font-bold text-accent">ACTIVE MENU</span>
                            <h1 className="text-2xl sm:text-3xl font-black text-ink truncate">
                                {restaurant?.name || 'رستوران'}
                            </h1>
                            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold text-ink-muted">
                                <span className="bg-mustard text-ink border-2 border-ink px-2 py-0.5 rounded-md font-mono font-bold inline-flex items-center gap-1">
                                    <Star size={12} className="fill-ink" aria-hidden="true" />
                                    {restaurant?.rating || '4.5'}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                    <Clock size={14} aria-hidden="true" />
                                    {restaurant?.time || '۳۰ دقیقه'}
                                </span>
                                <span>{restaurant?.type}</span>
                            </div>
                        </div>
                    </div>

                    {/* انتخاب شیوه تحویل */}
                    <div className="md:col-span-5 bg-canvas border-2 border-ink rounded-lg p-3.5 space-y-3">
                        <div className="flex items-center justify-between text-xs font-black">
                            <span>شیوه تحویل</span>
                            <span className="text-accent">
                                {deliveryMethod === 'pickup' ? 'رایگان' : `${deliveryFee.toLocaleString()} تومان`}
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                type="button"
                                onClick={() => setDeliveryMethod('delivery')}
                                aria-pressed={deliveryMethod === 'delivery'}
                                className={`min-h-[44px] rounded-md border-2 border-ink text-xs font-black flex items-center justify-center gap-1.5 transition-colors ${
                                    deliveryMethod === 'delivery'
                                        ? 'bg-ink text-white'
                                        : 'bg-surface text-ink hover:bg-surface-muted'
                                }`}
                            >
                                <Bike size={14} aria-hidden="true" />
                                <span>ارسال با پیک</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setDeliveryMethod('pickup')}
                                aria-pressed={deliveryMethod === 'pickup'}
                                className={`min-h-[44px] rounded-md border-2 border-ink text-xs font-black flex items-center justify-center gap-1.5 transition-colors ${
                                    deliveryMethod === 'pickup'
                                        ? 'bg-ink text-white'
                                        : 'bg-surface text-ink hover:bg-surface-muted'
                                }`}
                            >
                                <Store size={14} aria-hidden="true" />
                                <span>تحویل حضوری</span>
                            </button>
                        </div>
                    </div>
                </section>

                {/* تب‌های فیلتر منو */}
                <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="دسته‌بندی منو">
                    {MENU_TABS.map((tab) => {
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveTab(tab.id)}
                                className={`kitchen-btn px-4 py-2.5 min-h-[44px] text-xs font-black ${
                                    isActive
                                        ? 'bg-accent text-white'
                                        : 'bg-surface text-ink hover:bg-mustard/25'
                                }`}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* لیست غذاها */}
                {filteredMenu.length === 0 ? (
                    <div className="kitchen-card p-10 text-center space-y-2">
                        <p className="text-sm font-black text-ink">در این دسته آیتمی ثبت نشده است.</p>
                        <button
                            type="button"
                            onClick={() => setActiveTab('all')}
                            className="kitchen-btn bg-accent text-white text-xs font-black px-4 py-2.5 min-h-[44px]"
                        >
                            نمایش همه منو
                        </button>
                    </div>
                ) : (
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {filteredMenu.map((food) => {
                            const cartItem = cart.find((i) => i.id === food.id);
                            return (
                                <article
                                    key={food.id}
                                    className="kitchen-card p-4 flex items-center justify-between gap-4"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setSelectedFood(food)}
                                        className="flex items-center gap-3.5 text-right flex-1 min-w-0"
                                    >
                                        <div className="relative w-20 h-20 rounded-lg overflow-hidden border-2 border-ink shrink-0 bg-surface-muted">
                                            <img
                                                src={food.image}
                                                alt={food.name}
                                                width="80"
                                                height="80"
                                                loading="lazy"
                                                className="w-full h-full object-cover"
                                            />
                                            {cartItem && (
                                                <span className="absolute top-1 right-1 bg-accent text-white border border-ink font-mono text-[11px] font-bold px-1.5 rounded">
                                                    {cartItem.count}
                                                </span>
                                            )}
                                        </div>
                                        <div className="space-y-1 min-w-0">
                                            <h2 className="font-black text-sm text-ink truncate">
                                                {food.name}
                                            </h2>
                                            <p className="text-xs font-medium text-ink-muted line-clamp-2">
                                                {food.desc}
                                            </p>
                                            <p className="text-xs font-black text-ink pt-1">
                                                {food.price.toLocaleString()} تومان
                                            </p>
                                        </div>
                                    </button>

                                    <div className="shrink-0">
                                        {cartItem ? (
                                            <div className="flex items-center gap-1.5 bg-ink text-white border-2 border-ink rounded-lg p-1">
                                                <button
                                                    type="button"
                                                    onClick={() => onAddToCart(food)}
                                                    aria-label={`افزایش تعداد ${food.name}`}
                                                    className="w-8 h-8 flex items-center justify-center rounded bg-accent hover:bg-accent-hover text-white"
                                                >
                                                    <Plus size={14} aria-hidden="true" />
                                                </button>
                                                <span className="font-mono font-bold text-xs w-6 text-center">
                                                    {cartItem.count}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => onRemoveFromCart(food.id)}
                                                    aria-label={`کاهش تعداد ${food.name}`}
                                                    className="w-8 h-8 flex items-center justify-center rounded bg-surface/15 hover:bg-surface/25 text-white"
                                                >
                                                    <Minus size={14} aria-hidden="true" />
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => onAddToCart(food)}
                                                className="kitchen-btn bg-surface hover:bg-accent hover:text-white text-ink text-xs font-black px-4 py-2.5 min-h-[44px]"
                                            >
                                                افزودن
                                            </button>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </section>
                )}
            </div>

            {/* نوار شناور سبد خرید */}
            {totalCount > 0 && (
                <button
                    type="button"
                    onClick={onCartOpen}
                    className="fixed bottom-5 left-5 z-40 kitchen-btn bg-ink hover:bg-accent text-white px-5 py-3.5 flex items-center gap-3"
                >
                    <ShoppingBag size={18} className="text-mustard" aria-hidden="true" />
                    <div className="text-right">
                        <span className="block text-[11px] font-bold text-canvas/80">
                            مشاهده سبد خرید ({totalCount})
                        </span>
                        <span className="text-sm font-black">
                            {(totalPrice + deliveryFee).toLocaleString()} تومان
                        </span>
                    </div>
                </button>
            )}

            {/* مودال جزئیات غذا */}
            {selectedFood && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="food-modal-title"
                >
                    <div className="fixed inset-0 bg-ink/60" onClick={() => setSelectedFood(null)} />
                    <div className="kitchen-card w-full max-w-lg relative z-10 overflow-hidden flex flex-col max-h-[85vh]">
                        <div className="relative h-56 w-full border-b-2 border-ink bg-surface-muted shrink-0">
                            <img
                                src={selectedFood.image}
                                alt={selectedFood.name}
                                width="512"
                                height="224"
                                className="w-full h-full object-cover"
                            />
                            <button
                                type="button"
                                onClick={() => setSelectedFood(null)}
                                aria-label="بستن جزئیات غذا"
                                className="absolute top-3 right-3 min-w-[44px] min-h-[44px] rounded-lg border-2 border-ink bg-surface text-ink flex items-center justify-center shadow-[2px_2px_0_#111111]"
                            >
                                <X size={18} aria-hidden="true" />
                            </button>
                        </div>

                        <div className="p-6 space-y-4 overflow-y-auto">
                            <div className="flex items-start justify-between gap-4">
                                <h2 id="food-modal-title" className="text-xl font-black text-ink">
                                    {selectedFood.name}
                                </h2>
                                <span className="text-base font-black text-accent shrink-0">
                                    {selectedFood.price.toLocaleString()} تومان
                                </span>
                            </div>

                            <div className="bg-canvas border-2 border-ink rounded-lg p-4 space-y-1">
                                <h3 className="text-xs font-black text-ink">ترکیبات و توضیحات</h3>
                                <p className="text-xs font-medium text-ink-muted leading-relaxed">
                                    {selectedFood.desc}
                                </p>
                            </div>
                        </div>

                        <div className="p-4 border-t-2 border-ink bg-canvas flex items-center justify-between gap-4">
                            <span className="text-sm font-black text-ink">
                                {selectedFood.price.toLocaleString()} تومان
                            </span>
                            {selectedFoodCartItem ? (
                                <div className="flex items-center gap-2 bg-ink text-white border-2 border-ink rounded-lg p-1">
                                    <button
                                        type="button"
                                        onClick={() => onAddToCart(selectedFood)}
                                        aria-label={`افزایش تعداد ${selectedFood.name}`}
                                        className="w-9 h-9 flex items-center justify-center rounded bg-accent text-white"
                                    >
                                        <Plus size={15} aria-hidden="true" />
                                    </button>
                                    <span className="font-mono font-bold text-sm w-6 text-center">
                                        {selectedFoodCartItem.count}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => onRemoveFromCart(selectedFood.id)}
                                        aria-label={`کاهش تعداد ${selectedFood.name}`}
                                        className="w-9 h-9 flex items-center justify-center rounded bg-surface/15 text-white"
                                    >
                                        <Minus size={15} aria-hidden="true" />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => onAddToCart(selectedFood)}
                                    className="kitchen-btn bg-accent hover:bg-accent-hover text-white text-xs font-black px-5 py-3 min-h-[44px]"
                                >
                                    افزودن به سبد خرید
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* مودال اطلاعات رستوران */}
            {showInfoModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="info-modal-title"
                >
                    <div className="fixed inset-0 bg-ink/60" onClick={() => setShowInfoModal(false)} />
                    <div className="kitchen-card w-full max-w-md p-6 relative z-10 space-y-4">
                        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
                            <h2 id="info-modal-title" className="text-base font-black text-ink">
                                اطلاعات {restaurant?.name}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setShowInfoModal(false)}
                                aria-label="بستن پنجره اطلاعات"
                                className="min-w-[44px] min-h-[44px] rounded-lg border-2 border-ink bg-canvas flex items-center justify-center"
                            >
                                <X size={16} aria-hidden="true" />
                            </button>
                        </div>
                        <div className="space-y-2 text-xs font-bold text-ink-muted">
                            <p>نوع غذا: <strong className="text-ink">{restaurant?.type || 'در حال به‌روزرسانی'}</strong></p>
                            <p>زمان تقریبی ارسال: <strong className="text-ink">{restaurant?.time || '۳۰ دقیقه'}</strong></p>
                            <p>ساعت سرویس‌دهی: <strong className="text-ink">۱۲:۰۰ تا ۲۳:۴۵</strong></p>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}