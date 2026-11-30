import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-ink text-canvas border-t-4 border-accent mt-16" dir="rtl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="space-y-2 max-w-md">
                    <div className="flex items-center gap-2.5">
                        <span className="w-9 h-9 bg-accent text-white border-2 border-canvas rounded-md flex items-center justify-center font-mono font-bold text-base">
                            SF
                        </span>
                        <span className="font-black text-xl tracking-tight text-white">
                            اسنپ<span className="text-mustard">فود</span>
                        </span>
                    </div>
                    <p className="text-xs font-medium text-canvas/75 leading-relaxed">
                        سفارش آنلاین غذا از رستوران‌های فعال شهر، با تمرکز بر سرعت انتخاب، شفافیت قیمت و پیگیری لحظه‌ای.
                    </p>
                </div>

                <nav aria-label="پیوندهای فوتر" className="flex flex-wrap gap-3 text-xs font-extrabold">
                    <a
                        href="#top"
                        className="px-4 py-2.5 min-h-[44px] flex items-center rounded-md border-2 border-canvas/30 hover:border-mustard hover:text-mustard transition-colors"
                    >
                        بازگشت به بالا
                    </a>
                    <a
                        href="#categories-section"
                        className="px-4 py-2.5 min-h-[44px] flex items-center rounded-md border-2 border-canvas/30 hover:border-mustard hover:text-mustard transition-colors"
                    >
                        دسته‌بندی غذاها
                    </a>
                    <a
                        href="#restaurants-section"
                        className="px-4 py-2.5 min-h-[44px] flex items-center rounded-md border-2 border-canvas/30 hover:border-mustard hover:text-mustard transition-colors"
                    >
                        رستوران‌های فعال
                    </a>
                </nav>
            </div>
        </footer>
    );
}