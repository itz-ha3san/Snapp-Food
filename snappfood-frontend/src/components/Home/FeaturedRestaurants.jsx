import React, { useMemo } from 'react';
import { Star, Clock, Bike, ChevronLeft, RotateCcw } from 'lucide-react';
import { RESTAURANTS } from '../../data/restaurantsData.js';
import { RESTAURANT_MENUS } from '../../data/menuData.js';
const RESTAURANTS = [
    {
        id: 1,
        name: 'پیتزا هومه',
        type: 'پیتزا، ایتالیایی',
        categories: ['pizza'],
        rating: '4.9',
        time: '۲۵ تا ۳۵ دقیقه',
        delivery: 'ارسال رایگان',
        discount: '۲۰٪ تخفیف',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=75'
    },
    {
        id: 2,
        name: 'برگر فکتوری',
        type: 'برگر، فست‌فود',
        categories: ['burger'],
        rating: '4.7',
        time: '۲۰ تا ۳۰ دقیقه',
        delivery: 'ارسال رایگان',
        discount: '۱۵٪ تخفیف',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=75'
    },
    {
        id: 3,
        name: 'رستوران کوکو',
        type: 'سوشی، ژاپنی',
        categories: ['sushi'],
        rating: '4.8',
        time: '۴۵ تا ۵۵ دقیقه',
        delivery: 'ارسال رایگان',
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&auto=format&fit=crop&q=75'
    },
    {
        id: 4,
        name: 'کباب‌سرای لاله',
        type: 'کباب، غذای ایرانی',
        categories: ['iranian'],
        rating: '4.6',
        time: '۳۰ تا ۴۰ دقیقه',
        delivery: 'ارسال رایگان',
        image: 'https://images.unsplash.com/photo-1561651823-34fed0225408?w=600&auto=format&fit=crop&q=75'
    }
];

export default function FeaturedRestaurants({
                                                onRestaurantSelect,
                                                searchQuery = '',
                                                selectedCategories = [],
                                                onResetFilters
                                            }) {
    const filteredRestaurants = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return RESTAURANTS.filter((res) => {
            const matchesCategory =
                selectedCategories.length === 0 ||
                res.categories.some((cat) => selectedCategories.includes(cat));
            const matchesQuery =
                !q ||
                res.name.toLowerCase().includes(q) ||
                res.type.toLowerCase().includes(q);
            return matchesCategory && matchesQuery;
        });
    }, [searchQuery, selectedCategories]);

    return (
        <section
            id="restaurants-section"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
            dir="rtl"
        >
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8 border-b-2 border-ink pb-4">
                <div>
                    <span className="font-mono text-xs font-bold text-accent tracking-wide">
                        02 / ACTIVE KITCHENS
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-ink mt-1">
                        رستوران‌های آماده سفارش
                    </h2>
                </div>
                <span className="text-xs font-extrabold text-ink-muted">
                    نمایش {filteredRestaurants.length} از {RESTAURANTS.length} رستوران
                </span>
            </div>
            {/* پیش‌نمایش سریع ۲ غذای اصلی منو */}
            <div className="bg-canvas border-2 border-ink/15 rounded-md p-2.5 space-y-1.5">
                {(RESTAURANT_MENUS[res.categories[0]] || []).slice(0, 2).map((dish) => (
                    <div key={dish.id} className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-ink truncate max-w-[65%]">{dish.name}</span>
                        <span className="text-accent font-black shrink-0">
                                                    {dish.price.toLocaleString()} ت
                                                </span>
                    </div>
                ))}
            </div>

            {filteredRestaurants.length === 0 ? (
                <div className="kitchen-card p-10 text-center space-y-4">
                    <p className="text-base font-black text-ink">
                        هیچ رستورانی با این جستجو یا فیلتر پیدا نشد.
                    </p>
                    <p className="text-xs font-bold text-ink-muted">
                        عبارت جستجو را تغییر بده یا فیلتر دسته‌بندی را پاک کن.
                    </p>
                    <button
                        type="button"
                        onClick={onResetFilters}
                        className="kitchen-btn bg-accent hover:bg-accent-hover text-white text-xs font-black px-5 py-3 min-h-[44px] inline-flex items-center gap-2"
                    >
                        <RotateCcw size={14} aria-hidden="true" />
                        <span>نمایش همه رستوران‌ها</span>
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
                    {filteredRestaurants.map((res, idx) => {
                        const isLead = idx === 0 && filteredRestaurants.length > 2;
                        return (
                            <button
                                key={res.id}
                                type="button"
                                onClick={() => onRestaurantSelect && onRestaurantSelect(res)}
                                className={`kitchen-card group text-right overflow-hidden flex flex-col hover:-translate-y-1 transition-transform ${
                                    isLead ? 'lg:col-span-6' : 'lg:col-span-3'
                                }`}
                            >
                                <div className="relative aspect-4/3 w-full overflow-hidden border-b-2 border-ink bg-surface-muted">
                                    <img
                                        src={res.image}
                                        alt={res.name}
                                        width="600"
                                        height="450"
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                    {res.discount && (
                                        <span className="absolute top-3 right-3 bg-accent text-white border-2 border-ink text-xs font-black px-2.5 py-1 rounded-md shadow-[2px_2px_0_#111111]">
                                            {res.discount}
                                        </span>
                                    )}
                                    <span className="absolute top-3 left-3 bg-mustard text-ink border-2 border-ink text-xs font-black px-2 py-1 rounded-md flex items-center gap-1 shadow-[2px_2px_0_#111111]">
                                        <Star size={12} className="fill-ink" aria-hidden="true" />
                                        <span className="font-mono">{res.rating}</span>
                                    </span>
                                </div>

                                <div className="p-5 flex flex-col justify-between grow w-full gap-4">
                                    <div>
                                        <h3 className="font-black text-lg text-ink group-hover:text-accent transition-colors">
                                            {res.name}
                                        </h3>
                                        <p className="text-xs font-bold text-ink-muted mt-1">{res.type}</p>
                                    </div>

                                    <div className="flex items-center justify-between pt-3 border-t-2 border-surface-muted text-xs font-bold text-ink-muted">
                                        <span className="flex items-center gap-1">
                                            <Clock size={14} aria-hidden="true" />
                                            {res.time}
                                        </span>
                                        <span className="flex items-center gap-1 text-success font-extrabold">
                                            <Bike size={14} aria-hidden="true" />
                                            {res.delivery}
                                        </span>
                                        <span className="w-7 h-7 rounded-md border-2 border-ink bg-canvas group-hover:bg-accent group-hover:text-white flex items-center justify-center transition-colors">
                                            <ChevronLeft size={15} aria-hidden="true" />
                                        </span>
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}
        </section>
    );
}