import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, MapPin, Search, ChevronDown, X, Check } from 'lucide-react';

const LOCATION_DATA = {
    'تهران': ['تهران', 'شهریار', 'ورامین', 'پاکدشت', 'اسلامشهر', 'قرچک', 'قدس', 'ملارد', 'رباط‌کریم', 'دماوند', 'پرند'],
    'اصفهان': ['اصفهان', 'کاشان', 'خمینی‌شهر', 'نجف‌آباد', 'شاهین‌شهر', 'شهرضا', 'فلاورجان', 'مبارکه'],
    'آذربایجان شرقی': ['تبریز', 'مراغه', 'مرند', 'میانه', 'اهر', 'بناب', 'سراب', 'آذرشهر'],
    'آذربایجان غربی': ['ارومیه', 'خوی', 'بوکان', 'مهاباد', 'میاندوآب', 'سلماس'],
    'خراسان رضوی': ['مشهد', 'نیشابور', 'سبزوار', 'تربت‌حیدریه', 'قوچان', 'کاشمر'],
    'فارس': ['شیراز', 'مرودشت', 'کازرون', 'جهرم', 'لارستان', 'فسا'],
    'البرز': ['کرج', 'فردیس', 'کمال‌شهر', 'نظرآباد', 'محمدشهر', 'هشتگرد'],
    'مازندران': ['ساری', 'بابل', 'آمل', 'قائم‌شهر', 'بهشهر', 'چالوس', 'رامسر'],
    'گیلان': ['رشت', 'بندرانزلی', 'لاهیجان', 'لنگرود', 'آستارا', 'فومن'],
    'خوزستان': ['اهواز', 'دزفول', 'آبادان', 'بندر ماهشهر', 'خرمشهر', 'اندیمشک'],
    'کرمان': ['کرمان', 'سیرجان', 'رفسنجان', 'جیرفت', 'بم', 'زرند']
};

export default function Header({
                                   onAuthClick,
                                   currentLocation,
                                   onLocationChange,
                                   cartCount,
                                   onCartOpen,
                                   user,
                                   onNavigate
                               }) {
    const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
    const [tempProvince, setTempProvince] = useState(currentLocation?.province || 'تهران');
    const [tempCity, setTempCity] = useState(currentLocation?.city || 'تهران');
    const [provinceSearch, setProvinceSearch] = useState('');
    const [citySearch, setCitySearch] = useState('');

    useEffect(() => {
        if (!isLocationModalOpen) return;
        setTempProvince(currentLocation?.province || 'تهران');
        setTempCity(currentLocation?.city || 'تهران');
        setProvinceSearch('');
        setCitySearch('');

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setIsLocationModalOpen(false);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isLocationModalOpen, currentLocation]);

    const filteredProvinces = Object.keys(LOCATION_DATA).filter((prov) =>
        prov.includes(provinceSearch)
    );
    const cities = tempProvince ? LOCATION_DATA[tempProvince] || [] : [];
    const filteredCities = cities.filter((city) => city.includes(citySearch));

    const handleConfirmLocation = () => {
        if (tempProvince && tempCity && onLocationChange) {
            onLocationChange({ province: tempProvince, city: tempCity });
            setIsLocationModalOpen(false);
        }
    };

    return (
        <>
            <header className="sticky top-0 z-40 bg-surface border-b-2 border-ink" dir="rtl">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
                    {/* لوگو و انتخاب شهر */}
                    <div className="flex items-center gap-3 sm:gap-5 min-w-0">
                        <button
                            type="button"
                            onClick={() => onNavigate('home')}
                            className="flex items-center gap-2.5 min-h-[44px] shrink-0"
                            aria-label="بازگشت به صفحه اصلی اسنپ‌فود"
                        >
                            <span className="w-10 h-10 bg-accent text-white border-2 border-ink rounded-lg shadow-[2px_2px_0_#111111] flex items-center justify-center font-mono font-bold text-xl">
                                SF
                            </span>
                            <span className="font-black text-xl tracking-tight text-ink hidden sm:inline">
                                اسنپ<span className="text-accent">فود</span>
                            </span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setIsLocationModalOpen(true)}
                            className="kitchen-btn bg-canvas hover:bg-surface-muted px-3 py-2 min-h-[44px] flex items-center gap-2 text-xs font-extrabold text-ink max-w-[170px] sm:max-w-[220px]"
                            aria-label="تغییر استان و شهر"
                        >
                            <MapPin size={16} className="text-accent shrink-0" aria-hidden="true" />
                            <span className="truncate">{currentLocation?.city || 'تهران'}</span>
                            <ChevronDown size={14} className="text-ink-muted shrink-0" aria-hidden="true" />
                        </button>
                    </div>

                    {/* کنترل‌های سبد خرید و حساب کاربری */}
                    <div className="flex items-center gap-2.5 shrink-0">
                        <button
                            type="button"
                            onClick={onCartOpen}
                            aria-label={`سبد خرید (${cartCount} کالا)`}
                            className="kitchen-btn relative bg-surface hover:bg-surface-muted text-ink min-w-[44px] min-h-[44px] px-3 flex items-center justify-center gap-2"
                        >
                            <ShoppingCart size={18} aria-hidden="true" />
                            <span className="hidden sm:inline text-xs font-extrabold">سبد خرید</span>
                            {cartCount > 0 && (
                                <span className="bg-accent text-white border border-ink font-mono text-[11px] font-bold px-1.5 py-0.5 rounded-md leading-none">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={onOpenQuickSearch}
                            className="kitchen-btn bg-canvas hover:bg-surface-muted text-ink min-h-[44px] px-3 flex items-center gap-2 text-xs font-extrabold"
                            aria-label="جستجوی سریع (Ctrl+K)"
                        >
                            <Search size={16} aria-hidden="true" />
                            <span className="hidden md:inline">جستجو</span>
                            <kbd className="hidden md:inline font-mono text-[10px] bg-surface border border-ink px-1.5 py-0.5 rounded">
                                Ctrl+K
                            </kbd>
                        </button>

                        {user ? (
                            <button
                                type="button"
                                onClick={() => onNavigate('profile')}
                                className="kitchen-btn bg-ink text-white hover:bg-ink/90 min-h-[44px] px-3.5 sm:px-4 flex items-center gap-2 text-xs font-extrabold whitespace-nowrap"
                            >
                                <span className="w-2 h-2 bg-mustard rounded-full shrink-0" aria-hidden="true" />
                                <span className="max-w-[110px] sm:max-w-none truncate">{user.name || 'حساب من'}</span>
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={onAuthClick}
                                className="kitchen-btn bg-accent hover:bg-accent-hover text-white min-h-[44px] px-4 flex items-center gap-2 text-xs font-extrabold"
                            >
                                <User size={15} aria-hidden="true" />
                                <span>ورود / عضویت</span>
                            </button>
                        )}
                    </div>
                </div>
            </header>

            {/* مودال انتخاب استان و شهر */}
            {isLocationModalOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="location-modal-title"
                >
                    <div
                        className="absolute inset-0 bg-ink/60"
                        onClick={() => setIsLocationModalOpen(false)}
                    />
                    <div
                        className="kitchen-card w-full max-w-2xl p-6 relative z-10 flex flex-col max-h-[85vh]"
                        dir="rtl"
                    >
                        <div className="flex items-center justify-between border-b-2 border-ink pb-4 mb-4">
                            <h2 id="location-modal-title" className="text-lg font-black text-ink flex items-center gap-2">
                                <MapPin className="text-accent" size={20} aria-hidden="true" />
                                <span>انتخاب استان و شهر</span>
                            </h2>
                            <button
                                type="button"
                                onClick={() => setIsLocationModalOpen(false)}
                                aria-label="بستن پنجره انتخاب شهر"
                                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border-2 border-ink bg-canvas hover:bg-surface-muted text-ink"
                            >
                                <X size={18} aria-hidden="true" />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-hidden flex-1 min-h-[300px]">
                            {/* ستون استان */}
                            <div className="flex flex-col bg-canvas border-2 border-ink rounded-lg p-3.5 overflow-hidden">
                                <label htmlFor="province-search" className="text-xs font-black text-ink mb-2 block">
                                    ۱. انتخاب استان
                                </label>
                                <div className="relative flex items-center mb-3">
                                    <Search size={15} className="absolute right-3 text-ink-muted" aria-hidden="true" />
                                    <input
                                        id="province-search"
                                        type="text"
                                        placeholder="جستجوی استان..."
                                        value={provinceSearch}
                                        onChange={(e) => setProvinceSearch(e.target.value)}
                                        className="w-full text-xs font-bold bg-surface border-2 border-ink rounded-lg pr-9 pl-3 py-2.5 text-ink"
                                    />
                                </div>
                                <div className="overflow-y-auto flex-1 space-y-1.5 scrollbar-none">
                                    {filteredProvinces.map((prov) => (
                                        <button
                                            key={prov}
                                            type="button"
                                            onClick={() => {
                                                setTempProvince(prov);
                                                setTempCity('');
                                            }}
                                            className={`w-full text-right px-3 py-2.5 min-h-[40px] rounded-lg font-bold text-xs flex items-center justify-between border-2 transition-colors ${
                                                tempProvince === prov
                                                    ? 'bg-accent text-white border-ink'
                                                    : 'bg-surface text-ink border-transparent hover:border-ink'
                                            }`}
                                        >
                                            <span>استان {prov}</span>
                                            {tempProvince === prov && <Check size={14} aria-hidden="true" />}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* ستون شهر */}
                            <div className="flex flex-col bg-canvas border-2 border-ink rounded-lg p-3.5 overflow-hidden">
                                <label htmlFor="city-search" className="text-xs font-black text-ink mb-2 block">
                                    ۲. شهرهای {tempProvince || 'استان انتخاب شده'}
                                </label>
                                <div className="relative flex items-center mb-3">
                                    <Search size={15} className="absolute right-3 text-ink-muted" aria-hidden="true" />
                                    <input
                                        id="city-search"
                                        type="text"
                                        disabled={!tempProvince}
                                        placeholder="جستجوی شهر..."
                                        value={citySearch}
                                        onChange={(e) => setCitySearch(e.target.value)}
                                        className="w-full text-xs font-bold bg-surface border-2 border-ink rounded-lg pr-9 pl-3 py-2.5 text-ink disabled:opacity-50"
                                    />
                                </div>
                                <div className="overflow-y-auto flex-1 space-y-1.5 scrollbar-none">
                                    {tempProvince && filteredCities.map((city) => (
                                        <button
                                            key={city}
                                            type="button"
                                            onClick={() => setTempCity(city)}
                                            className={`w-full text-right px-3 py-2.5 min-h-[40px] rounded-lg font-bold text-xs flex items-center justify-between border-2 transition-colors ${
                                                tempCity === city
                                                    ? 'bg-ink text-white border-ink'
                                                    : 'bg-surface text-ink border-transparent hover:border-ink'
                                            }`}
                                        >
                                            <span>{city}</span>
                                            {tempCity === city && <Check size={14} className="text-mustard" aria-hidden="true" />}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="border-t-2 border-ink pt-4 mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                            <div className="text-xs font-bold text-ink-muted">
                                {tempProvince && tempCity ? (
                                    <span>
                                        محدوده انتخابی: <strong className="text-ink">{tempProvince}، {tempCity}</strong>
                                    </span>
                                ) : (
                                    <span className="text-accent">لطفاً شهر خود را انتخاب کنید.</span>
                                )}
                            </div>
                            <button
                                type="button"
                                disabled={!tempProvince || !tempCity}
                                onClick={handleConfirmLocation}
                                className="kitchen-btn bg-accent hover:bg-accent-hover text-white font-black text-xs px-6 py-3 min-h-[44px] disabled:opacity-40 w-full sm:w-auto"
                            >
                                تایید و اعمال موقعیت
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}