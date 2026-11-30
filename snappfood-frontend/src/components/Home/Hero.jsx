import React, { useState, useEffect } from 'react';
import { Search, MapPin } from 'lucide-react';

const SUGGESTIONS = ['پیتزا هومه', 'برگر فکتوری', 'سوشی', 'کباب‌سرای لاله'];

export default function Hero({ currentLocation, searchQuery, onSearchChange, onSearchSubmit }) {
    const [placeholderIdx, setPlaceholderIdx] = useState(0);

    const province = currentLocation?.province || 'تهران';
    const city = currentLocation?.city || 'تهران';

    useEffect(() => {
        const timer = setInterval(() => {
            setPlaceholderIdx((prev) => (prev + 1) % SUGGESTIONS.length);
        }, 3500);
        return () => clearInterval(timer);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSearchSubmit) onSearchSubmit(searchQuery);
    };

    return (
        <section className="border-b-2 border-ink bg-canvas" dir="rtl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* ستون راست: تیتر و فرم جستجوی واقعی */}
                <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 bg-mustard text-ink border-2 border-ink px-3 py-1 rounded-md text-xs font-black shadow-[2px_2px_0_#111111]">
                        <MapPin size={14} aria-hidden="true" />
                        <span>سرویس فعال در {province}، {city}</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-ink leading-[1.15] tracking-tight">
                        سفارش آنلاین غذا،
                        <br />
                        <span className="text-accent">داغ و بی‌معطلی</span> در {city}
                    </h1>

                    <p className="text-sm sm:text-base font-bold text-ink-muted max-w-xl leading-relaxed">
                        نام رستوران یا نوع غذای دلخواهت را جستجو کن تا مستقیم از منوی فعال اطراف خودت سفارش بدهی.
                    </p>

                    <form onSubmit={handleSubmit} className="w-full max-w-xl">
                        <label htmlFor="hero-search-input" className="sr-only">
                            جستجوی رستوران یا غذا
                        </label>
                        <div className="flex flex-col sm:flex-row gap-2.5">
                            <div className="flex-1 flex items-center bg-surface border-2 border-ink rounded-lg px-3.5 shadow-[4px_4px_0_#111111] focus-within:border-accent">
                                <Search size={18} className="text-ink-muted shrink-0" aria-hidden="true" />
                                <input
                                    id="hero-search-input"
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => onSearchChange(e.target.value)}
                                    placeholder={`جستجوی ${SUGGESTIONS[placeholderIdx]}...`}
                                    className="w-full bg-transparent py-3.5 pr-3 text-sm font-bold text-ink outline-none"
                                />
                            </div>
                            <button
                                type="submit"
                                className="kitchen-btn bg-accent hover:bg-accent-hover text-white font-black text-sm px-7 py-3.5 min-h-[48px] shrink-0"
                            >
                                جستجو در منوها
                            </button>
                        </div>
                    </form>
                </div>
                {/* نوار تایپوگرافی مرز Hero */}
                <div className="kitchen-band py-2.5 px-4">
                    <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs font-black">
                        <span>URBAN STREET KITCHEN</span>
                        <span className="text-mustard">ارسال مستقیم از آشپزخانه‌های فعال {city}</span>
                        <span className="font-mono text-canvas/80">CTRL + K جستجوی سریع</span>
                    </div>
                </div>
                {/* ستون چپ: قاب تصویری غذا با هویت چاپی شهری */}
                <div className="lg:col-span-5">
                    <div className="kitchen-card p-3 bg-surface">
                        <div className="relative aspect-4/3 w-full overflow-hidden rounded-md border-2 border-ink bg-surface-muted">
                            <img
                                src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80"
                                alt="پیتزای تنوری تازه آماده ارسال"
                                width="800"
                                height="600"
                                fetchPriority="high"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-3 right-3 bg-ink text-white border-2 border-surface px-3 py-1.5 rounded-md text-xs font-black">
                                تحویل مستقیم از آشپزخانه
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}