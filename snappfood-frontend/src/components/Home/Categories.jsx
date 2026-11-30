import React from 'react';
import { X } from 'lucide-react';

const CATEGORIES = [
    { id: 'pizza', label: 'پیتزا' },
    { id: 'burger', label: 'برگر و فست‌فود' },
    { id: 'iranian', label: 'ایرانی و کباب' },
    { id: 'sushi', label: 'سوشی و ژاپنی' }
];

export default function Categories({ selectedCategories = [], onSelectCategories }) {
    const toggleCategory = (catId) => {
        if (!onSelectCategories) return;
        const updated = selectedCategories.includes(catId)
            ? selectedCategories.filter((id) => id !== catId)
            : [...selectedCategories, catId];
        onSelectCategories(updated);
    };

    return (
        <section
            id="categories-section"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-4"
            dir="rtl"
        >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                    <span className="font-mono text-xs font-bold text-accent tracking-wide">
                        01 / CATEGORIES
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-ink mt-1">
                        فیلتر بر اساس نوع غذا
                    </h2>
                </div>

                {selectedCategories.length > 0 && (
                    <button
                        type="button"
                        onClick={() => onSelectCategories([])}
                        className="kitchen-btn bg-surface hover:bg-surface-muted text-ink text-xs font-black px-3.5 py-2 min-h-[44px] flex items-center gap-1.5"
                    >
                        <X size={14} aria-hidden="true" />
                        <span>حذف فیلترها ({selectedCategories.length})</span>
                    </button>
                )}
            </div>

            <div className="flex flex-wrap gap-3">
                {CATEGORIES.map((cat) => {
                    const isSelected = selectedCategories.includes(cat.id);
                    return (
                        <button
                            key={cat.id}
                            type="button"
                            onClick={() => toggleCategory(cat.id)}
                            aria-pressed={isSelected}
                            className={`kitchen-btn px-5 py-3 min-h-[46px] text-sm font-black transition-colors ${
                                isSelected
                                    ? 'bg-accent text-white'
                                    : 'bg-surface text-ink hover:bg-mustard/25'
                            }`}
                        >
                            {cat.label}
                        </button>
                    );
                })}
            </div>
        </section>
    );
}