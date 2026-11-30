import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, Store, UtensilsCrossed } from 'lucide-react';
import { RESTAURANTS } from '../../data/restaurantsData.js';
import { RESTAURANT_MENUS } from '../../data/menuData.js';

export default function CommandSearchModal({ isOpen, onClose, onSelectRestaurant }) {
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;
        setQuery('');
        setTimeout(() => inputRef.current?.focus(), 30);

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    const results = useMemo(() => {
        const q = query.trim().toLowerCase();
        const matchedRestaurants = RESTAURANTS.filter(
            (res) => !q || res.name.toLowerCase().includes(q) || res.type.toLowerCase().includes(q)
        );

        const matchedFoods = [];
        RESTAURANTS.forEach((res) => {
            const cat = res.categories?.[0];
            const menu = RESTAURANT_MENUS[cat] || [];
            menu.forEach((food) => {
                if (
                    !q ||
                    food.name.toLowerCase().includes(q) ||
                    food.desc.toLowerCase().includes(q)
                ) {
                    matchedFoods.push({ ...food, restaurant: res });
                }
            });
        });

        return {
            restaurants: matchedRestaurants,
            foods: q ? matchedFoods.slice(0, 6) : matchedFoods.slice(0, 4)
        };
    }, [query]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
            role="dialog"
            aria-modal="true"
            aria-label="جستجوی سریع رستوران و غذا"
            dir="rtl"
        >
            <div className="fixed inset-0 bg-ink/65" onClick={onClose} />

            <div className="kitchen-card w-full max-w-xl relative z-10 overflow-hidden flex flex-col max-h-[75vh]">
                <div className="flex items-center gap-3 px-4 py-3 border-b-2 border-ink bg-canvas">
                    <Search size={18} className="text-accent shrink-0" aria-hidden="true" />
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="نام غذا یا رستوران را بنویس (مثلاً پپرونی، سوشی، هومه)..."
                        className="flex-1 bg-transparent text-sm font-bold text-ink outline-none py-1"
                    />
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="بستن جستجوی سریع"
                        className="min-w-[36px] min-h-[36px] rounded-md border-2 border-ink bg-surface flex items-center justify-center text-ink"
                    >
                        <X size={16} aria-hidden="true" />
                    </button>
                </div>

                <div className="overflow-y-auto p-4 space-y-5 bg-surface">
                    {results.restaurants.length === 0 && results.foods.length === 0 ? (
                        <p className="text-center py-8 text-xs font-black text-ink-muted">
                            موردی با عبارت «{query}» پیدا نشد.
                        </p>
                    ) : (
                        <>
                            {results.restaurants.length > 0 && (
                                <div className="space-y-2">
                                    <span className="text-[11px] font-black text-ink-muted block">
                                        رستوران‌ها
                                    </span>
                                    {results.restaurants.map((res) => (
                                        <button
                                            key={res.id}
                                            type="button"
                                            onClick={() => {
                                                onSelectRestaurant(res);
                                                onClose();
                                            }}
                                            className="w-full text-right p-3 rounded-lg border-2 border-ink/20 hover:border-ink hover:bg-canvas flex items-center justify-between gap-3 transition-colors"
                                        >
                                            <div className="flex items-center gap-2.5 min-w-0">
                                                <Store size={16} className="text-accent shrink-0" aria-hidden="true" />
                                                <span className="font-black text-xs text-ink truncate">{res.name}</span>
                                                <span className="text-[11px] font-bold text-ink-muted truncate">{res.type}</span>
                                            </div>
                                            <span className="font-mono text-xs font-bold bg-mustard px-2 py-0.5 rounded border border-ink">
                                                {res.rating}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            )}

                            {results.foods.length > 0 && (
                                <div className="space-y-2">
                                    <span className="text-[11px] font-black text-ink-muted block">
                                        غذاهای منو
                                    </span>
                                    {results.foods.map((food) => (
                                        <button
                                            key={`${food.restaurant.id}-${food.id}`}
                                            type="button"
                                            onClick={() => {
                                                onSelectRestaurant(food.restaurant);
                                                onClose();
                                            }}
                                            className="w-full text-right p-3 rounded-lg border-2 border-ink/20 hover:border-ink hover:bg-canvas flex items-center justify-between gap-3 transition-colors"
                                        >
                                            <div className="flex items-center gap-2.5 min-w-0">
                                                <UtensilsCrossed size={15} className="text-ink-muted shrink-0" aria-hidden="true" />
                                                <div className="min-w-0">
                                                    <span className="font-black text-xs text-ink block truncate">{food.name}</span>
                                                    <span className="text-[11px] font-bold text-ink-muted block truncate">
                                                        در {food.restaurant.name}
                                                    </span>
                                                </div>
                                            </div>
                                            <span className="text-xs font-black text-accent shrink-0">
                                                {food.price.toLocaleString()} تومان
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}