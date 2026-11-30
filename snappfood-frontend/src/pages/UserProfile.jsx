import React, { useState, useEffect } from 'react';
import {
    User,
    MapPin,
    History,
    RefreshCw,
    Star,
    Trash2,
    Plus,
    Wallet,
    Edit3,
    Check,
    X,
    LogOut,
    Home,
    Calendar,
    Mail,
    ArrowLeftRight,
    Heart,
    Bell,
    MessageSquare,
    HelpCircle,
    AlertTriangle,
    ShoppingBag,
    ChevronDown,
    FileText,
    Smartphone,
    Copy
} from 'lucide-react';

const PROFILE_TABS = [
    { id: 'orders', label: 'سفارش‌ها', icon: History },
    { id: 'info', label: 'اطلاعات حساب', icon: User },
    { id: 'addresses', label: 'نشانی‌ها', icon: MapPin },
    { id: 'wallet', label: 'کیف پول', icon: Wallet },
    { id: 'favorites', label: 'علاقه‌مندی‌ها', icon: Heart },
    { id: 'support', label: 'پشتیبانی', icon: MessageSquare }
];

const FAQS = [
    {
        q: 'چگونه می‌توان سفارش را لغو کرد؟',
        a: 'تا پیش از تایید سفارش توسط رستوران می‌توانید از بخش پیگیری سفارش اقدام به لغو کنید.'
    },
    {
        q: 'زمان بازگشت وجه به کیف پول چقدر است؟',
        a: 'مبلغ سفارش‌های لغوشده بلافاصله به موجودی کیف پول حساب کاربری اضافه می‌شود.'
    }
];

export default function UserProfile({
                                        user,
                                        pastOrders = [],
                                        onReorder,
                                        onAddComment,
                                        onLogout,
                                        onGoHome
                                    }) {
    const [activeTab, setActiveTab] = useState('orders');
    const [statusNotice, setStatusNotice] = useState('');

    // ۱. اطلاعات حساب
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [profileImage, setProfileImage] = useState(null);
    const [profileData, setProfileData] = useState({
        name: user?.name || 'کاربر اسنپ‌فود',
        phone: user?.phone || '09123456789',
        email: user?.email || '',
        birthDate: '۱۳۷۸/۰۶/۱۵'
    });
    const [tempProfileData, setTempProfileData] = useState({ ...profileData });
    const [showOtpModal, setShowOtpModal] = useState(false);
    const [newPhone, setNewPhone] = useState('');
    const [otpCode, setOtpCode] = useState('');

    // ۲. نشانی‌ها
    const [addresses, setAddresses] = useState([
        { id: 1, title: 'خانه', tag: 'خانه', detail: 'بلوار آزادی، خیابان جیحون، پلاک ۱۲', isDefault: true },
        { id: 2, title: 'دفتر کار', tag: 'محل کار', detail: 'میدان ونک، خیابان ملاصدرا، پلاک ۴۵', isDefault: false }
    ]);
    const [showAddressForm, setShowAddressForm] = useState(false);
    const [editingAddressId, setEditingAddressId] = useState(null);
    const [newTitle, setNewTitle] = useState('');
    const [newDetail, setNewDetail] = useState('');
    const [newTag, setNewTag] = useState('خانه');

    // ۳. کیف پول و تخفیف‌ها
    const [walletBalance, setWalletBalance] = useState(125000);
    const [chargeAmount, setChargeAmount] = useState('');
    const [transactions, setTransactions] = useState([
        { id: 1, type: 'charge', amount: 50000, date: '۱۴۰۵/۰۴/۱۰' },
        { id: 2, type: 'order_pay', amount: -85000, date: '۱۴۰۵/۰۴/۰۸' }
    ]);
    const [copiedCode, setCopiedCode] = useState('');
    const discounts = [
        { id: 1, code: 'OFF30', description: '۳۰٪ تخفیف تا سقف ۵۰٬۰۰۰ تومان', expiry: 'فعال در تسویه حساب' },
        { id: 2, code: 'SNAP20', description: '۲۰٬۰۰۰ تومان تخفیف سبد خرید', expiry: 'فعال در سبد خرید' }
    ];

    // ۴. علاقه‌مندی‌ها
    const [wishlist, setWishlist] = useState([
        { id: 1, name: 'پیتزا هومه', rate: '4.9', type: 'پیتزا، ایتالیایی' },
        { id: 2, name: 'برگر فکتوری', rate: '4.7', type: 'برگر، فست‌فود' }
    ]);

    // ۵. اعلان‌ها و پشتیبانی
    const [notifications, setNotifications] = useState({ sms: true, app: true, email: false });
    const [openFaq, setOpenFaq] = useState(null);
    const [reportOrderId, setReportOrderId] = useState('');
    const [reportText, setReportText] = useState('');

    // ۶. فاکتور و خروج
    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const [confirmLogout, setConfirmLogout] = useState(false);

    const showFeedback = (message) => {
        setStatusNotice(message);
        setTimeout(() => setStatusNotice(''), 3500);
    };

    useEffect(() => {
        if (!showOtpModal && !selectedInvoice) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setShowOtpModal(false);
                setSelectedInvoice(null);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [showOtpModal, selectedInvoice]);

    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setProfileImage(URL.createObjectURL(e.target.files[0]));
            showFeedback('تصویر پروفایل به‌روزرسانی شد.');
        }
    };

    const handleVerifyOtp = (e) => {
        e.preventDefault();
        if (!/^09\d{9}$/.test(newPhone) || otpCode.trim().length < 4) return;
        setProfileData((prev) => ({ ...prev, phone: newPhone }));
        setTempProfileData((prev) => ({ ...prev, phone: newPhone }));
        setShowOtpModal(false);
        setNewPhone('');
        setOtpCode('');
        showFeedback('شماره موبایل با موفقیت تغییر کرد.');
    };

    const handleSaveProfile = (e) => {
        e.preventDefault();
        setProfileData({ ...tempProfileData });
        setIsEditingProfile(false);
        showFeedback('تغییرات اطلاعات حساب ذخیره شد.');
    };

    const handleSaveAddress = (e) => {
        e.preventDefault();
        if (!newTitle.trim() || !newDetail.trim()) return;

        if (editingAddressId) {
            setAddresses((prev) =>
                prev.map((addr) =>
                    addr.id === editingAddressId
                        ? { ...addr, title: newTitle.trim(), tag: newTag, detail: newDetail.trim() }
                        : addr
                )
            );
            setEditingAddressId(null);
            showFeedback('نشانی ویرایش شد.');
        } else {
            setAddresses((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    title: newTitle.trim(),
                    tag: newTag,
                    detail: newDetail.trim(),
                    isDefault: prev.length === 0
                }
            ]);
            showFeedback('نشانی جدید ثبت شد.');
        }

        setNewTitle('');
        setNewDetail('');
        setNewTag('خانه');
        setShowAddressForm(false);
    };

    const handleEditAddress = (addr) => {
        setEditingAddressId(addr.id);
        setNewTitle(addr.title);
        setNewDetail(addr.detail);
        setNewTag(addr.tag);
        setShowAddressForm(true);
    };

    const handleChargeWallet = (e) => {
        e.preventDefault();
        const amount = Number(chargeAmount);
        if (!Number.isFinite(amount) || amount < 10000) {
            showFeedback('حداقل مبلغ شارژ ۱۰٬۰۰۰ تومان است.');
            return;
        }
        setWalletBalance((prev) => prev + amount);
        setTransactions((prev) => [
            { id: Date.now(), type: 'charge', amount, date: 'امروز' },
            ...prev
        ]);
        setChargeAmount('');
        showFeedback(`کیف پول به مبلغ ${amount.toLocaleString()} تومان شارژ شد.`);
    };

    const handleCopyDiscount = (code) => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(code);
        }
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(''), 2000);
    };

    const handleReportSubmit = (e) => {
        e.preventDefault();
        if (!reportText.trim()) return;
        setReportOrderId('');
        setReportText('');
        showFeedback('گزارش مشکل شما ثبت شد و در صف بررسی قرار گرفت.');
    };

    return (
        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 text-right bg-canvas text-ink" dir="rtl">
            {/* نوار پیام وضعیت */}
            {statusNotice && (
                <div
                    role="status"
                    className="mb-6 bg-ink text-white border-2 border-ink rounded-lg px-4 py-3 text-xs font-black flex items-center justify-between shadow-[4px_4px_0_#D92D20]"
                >
                    <span>{statusNotice}</span>
                    <button
                        type="button"
                        onClick={() => setStatusNotice('')}
                        aria-label="بستن پیام"
                        className="text-canvas hover:text-mustard"
                    >
                        <X size={16} aria-hidden="true" />
                    </button>
                </div>
            )}

            {/* هدر پروفایل و آمار واقعی */}
            <section className="kitchen-card p-6 mb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 flex items-center gap-4">
                    <div className="relative shrink-0">
                        <div className="w-16 h-16 bg-canvas border-2 border-ink rounded-lg flex items-center justify-center overflow-hidden">
                            {profileImage ? (
                                <img
                                    src={profileImage}
                                    alt={profileData.name}
                                    width="64"
                                    height="64"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <User size={28} className="text-ink-muted" aria-hidden="true" />
                            )}
                        </div>
                        <label className="mt-1.5 block text-center text-[11px] font-black text-accent underline">
                            تغییر عکس
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="sr-only"
                            />
                        </label>
                    </div>

                    <div className="min-w-0">
                        <h1 className="font-black text-xl text-ink truncate">{profileData.name}</h1>
                        <p className="text-xs font-bold text-ink-muted mt-1">
                            تلفن همراه: <span className="font-mono text-ink">{profileData.phone}</span>
                        </p>
                    </div>
                </div>

                <div className="lg:col-span-5 flex flex-wrap items-center justify-start lg:justify-end gap-3">
                    <div className="bg-canvas border-2 border-ink rounded-lg px-3.5 py-2 text-xs font-black flex items-center gap-2">
                        <ShoppingBag size={15} className="text-accent" aria-hidden="true" />
                        <span>{pastOrders.length} سفارش</span>
                    </div>
                    <div className="bg-mustard/25 border-2 border-ink rounded-lg px-3.5 py-2 text-xs font-black">
                        {walletBalance.toLocaleString()} تومان
                    </div>

                    {onGoHome && (
                        <button
                            type="button"
                            onClick={onGoHome}
                            className="kitchen-btn bg-surface text-ink text-xs font-black px-3.5 py-2 min-h-[44px] inline-flex items-center gap-1.5"
                        >
                            <Home size={14} aria-hidden="true" />
                            <span>خانه</span>
                        </button>
                    )}

                    {onLogout && (
                        confirmLogout ? (
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={onLogout}
                                    className="kitchen-btn bg-accent text-white text-xs font-black px-3 py-2 min-h-[44px]"
                                >
                                    تایید خروج
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setConfirmLogout(false)}
                                    className="kitchen-btn bg-surface text-ink text-xs font-black px-3 py-2 min-h-[44px]"
                                >
                                    انصراف
                                </button>
                            </div>
                        ) : (
                            <button
                                type="button"
                                onClick={() => setConfirmLogout(true)}
                                className="kitchen-btn bg-canvas hover:bg-accent hover:text-white text-ink text-xs font-black px-3.5 py-2 min-h-[44px] inline-flex items-center gap-1.5"
                            >
                                <LogOut size={14} aria-hidden="true" />
                                <span>خروج</span>
                            </button>
                        )
                    )}
                </div>
            </section>

            {/* تب‌های ناوبری */}
            <div
                role="tablist"
                aria-label="بخش‌های پروفایل کاربری"
                className="flex flex-wrap gap-2.5 mb-8"
            >
                {PROFILE_TABS.map((tab) => {
                    const IconComponent = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => {
                                setActiveTab(tab.id);
                                setShowAddressForm(false);
                                setEditingAddressId(null);
                            }}
                            className={`kitchen-btn px-4 py-2.5 min-h-[44px] text-xs font-black inline-flex items-center gap-2 ${
                                isActive
                                    ? 'bg-accent text-white'
                                    : 'bg-surface text-ink hover:bg-mustard/25'
                            }`}
                        >
                            <IconComponent size={15} aria-hidden="true" />
                            <span>{tab.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* ۱. سفارش‌ها */}
            {activeTab === 'orders' && (
                <section className="space-y-4">
                    {pastOrders.length === 0 ? (
                        <div className="kitchen-card p-10 text-center space-y-2">
                            <p className="text-sm font-black text-ink">هنوز سفارشی ثبت نکرده‌اید.</p>
                            <p className="text-xs font-bold text-ink-muted">
                                پس از اولین سفارش، تاریخچه و فاکتورها اینجا نمایش داده می‌شوند.
                            </p>
                        </div>
                    ) : (
                        pastOrders.map((order) => (
                            <article
                                key={order.id}
                                className="kitchen-card p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4"
                            >
                                <div className="space-y-1.5">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h2 className="font-black text-sm text-ink">{order.restaurantName}</h2>
                                        <span className="bg-success text-white border border-ink text-[10px] font-black px-2 py-0.5 rounded">
                                            تحویل شده
                                        </span>
                                        <span className="font-mono text-[11px] font-bold text-ink-muted">
                                            #{order.id}
                                        </span>
                                    </div>
                                    <p className="text-xs font-medium text-ink-muted">{order.itemsSummary}</p>
                                    <p className="text-xs font-black text-ink">
                                        {order.total.toLocaleString()} تومان
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedInvoice(order)}
                                        className="kitchen-btn bg-canvas text-ink text-xs font-black px-3.5 py-2 min-h-[44px] inline-flex items-center gap-1.5"
                                    >
                                        <FileText size={14} aria-hidden="true" />
                                        <span>فاکتور</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => onAddComment && onAddComment(order)}
                                        className="kitchen-btn bg-mustard/30 text-ink text-xs font-black px-3.5 py-2 min-h-[44px] inline-flex items-center gap-1.5"
                                    >
                                        <Star size={14} className="fill-ink" aria-hidden="true" />
                                        <span>ثبت امتیاز</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            onReorder && onReorder(order.cartItems, order.restaurantObj)
                                        }
                                        className="kitchen-btn bg-accent hover:bg-accent-hover text-white text-xs font-black px-4 py-2 min-h-[44px] inline-flex items-center gap-1.5"
                                    >
                                        <RefreshCw size={14} aria-hidden="true" />
                                        <span>سفارش مجدد</span>
                                    </button>
                                </div>
                            </article>
                        ))
                    )}
                </section>
            )}

            {/* ۲. اطلاعات حساب */}
            {activeTab === 'info' && (
                <section className="space-y-6">
                    <form onSubmit={handleSaveProfile} className="kitchen-card p-6 space-y-5">
                        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
                            <h2 className="font-black text-sm text-ink">مشخصات حساب کاربری</h2>
                            {!isEditingProfile && (
                                <button
                                    type="button"
                                    onClick={() => setIsEditingProfile(true)}
                                    className="kitchen-btn bg-canvas text-ink text-xs font-black px-3.5 py-2 min-h-[44px] inline-flex items-center gap-1.5"
                                >
                                    <Edit3 size={14} aria-hidden="true" />
                                    <span>ویرایش اطلاعات</span>
                                </button>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="profile-name" className="text-xs font-black text-ink block mb-1.5">
                                    نام و نام خانوادگی
                                </label>
                                <input
                                    id="profile-name"
                                    type="text"
                                    disabled={!isEditingProfile}
                                    value={tempProfileData.name}
                                    onChange={(e) =>
                                        setTempProfileData({ ...tempProfileData, name: e.target.value })
                                    }
                                    className="w-full bg-canvas border-2 border-ink rounded-lg px-3 py-2.5 text-xs font-bold text-ink disabled:opacity-60"
                                />
                            </div>

                            <div>
                                <div className="flex items-center justify-between mb-1.5">
                                    <label htmlFor="profile-phone" className="text-xs font-black text-ink">
                                        شماره موبایل
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => setShowOtpModal(true)}
                                        className="text-xs font-black text-accent underline inline-flex items-center gap-1"
                                    >
                                        <Smartphone size={12} aria-hidden="true" />
                                        <span>تغییر شماره</span>
                                    </button>
                                </div>
                                <input
                                    id="profile-phone"
                                    type="text"
                                    disabled
                                    value={profileData.phone}
                                    dir="ltr"
                                    className="w-full bg-surface-muted border-2 border-ink/40 rounded-lg px-3 py-2.5 text-xs font-mono font-bold text-ink-muted text-left"
                                />
                            </div>

                            <div>
                                <label htmlFor="profile-email" className="text-xs font-black text-ink mb-1.5 flex items-center gap-1">
                                    <Mail size={13} aria-hidden="true" />
                                    <span>ایمیل (اختیاری)</span>
                                </label>
                                <input
                                    id="profile-email"
                                    type="email"
                                    disabled={!isEditingProfile}
                                    placeholder="name@example.com"
                                    value={tempProfileData.email}
                                    onChange={(e) =>
                                        setTempProfileData({ ...tempProfileData, email: e.target.value })
                                    }
                                    dir="ltr"
                                    className="w-full bg-canvas border-2 border-ink rounded-lg px-3 py-2.5 text-xs font-bold text-ink text-left disabled:opacity-60"
                                />
                            </div>

                            <div>
                                <label htmlFor="profile-birth" className="text-xs font-black text-ink mb-1.5 flex items-center gap-1">
                                    <Calendar size={13} aria-hidden="true" />
                                    <span>تاریخ تولد</span>
                                </label>
                                <input
                                    id="profile-birth"
                                    type="text"
                                    disabled={!isEditingProfile}
                                    value={tempProfileData.birthDate}
                                    onChange={(e) =>
                                        setTempProfileData({ ...tempProfileData, birthDate: e.target.value })
                                    }
                                    className="w-full bg-canvas border-2 border-ink rounded-lg px-3 py-2.5 text-xs font-bold text-ink disabled:opacity-60"
                                />
                            </div>
                        </div>

                        {isEditingProfile && (
                            <div className="flex justify-end gap-2.5 pt-3 border-t-2 border-surface-muted">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTempProfileData({ ...profileData });
                                        setIsEditingProfile(false);
                                    }}
                                    className="kitchen-btn bg-canvas text-ink text-xs font-black px-4 py-2.5 min-h-[44px] inline-flex items-center gap-1"
                                >
                                    <X size={14} aria-hidden="true" />
                                    <span>انصراف</span>
                                </button>
                                <button
                                    type="submit"
                                    className="kitchen-btn bg-ink text-white text-xs font-black px-5 py-2.5 min-h-[44px] inline-flex items-center gap-1"
                                >
                                    <Check size={14} aria-hidden="true" />
                                    <span>ذخیره تغییرات</span>
                                </button>
                            </div>
                        )}
                    </form>

                    {/* تنظیمات اعلان‌ها */}
                    <div className="kitchen-card p-6">
                        <h3 className="font-black text-sm text-ink mb-4 flex items-center gap-2">
                            <Bell size={16} className="text-accent" aria-hidden="true" />
                            <span>تنظیمات اطلاع‌رسانی</span>
                        </h3>
                        <div className="flex flex-wrap gap-6 text-xs font-bold text-ink">
                            <label className="flex items-center gap-2 min-h-[44px]">
                                <input
                                    type="checkbox"
                                    checked={notifications.sms}
                                    onChange={(e) =>
                                        setNotifications({ ...notifications, sms: e.target.checked })
                                    }
                                    className="accent-accent w-4 h-4"
                                />
                                <span>پیامک وضعیت سفارش</span>
                            </label>
                            <label className="flex items-center gap-2 min-h-[44px]">
                                <input
                                    type="checkbox"
                                    checked={notifications.app}
                                    onChange={(e) =>
                                        setNotifications({ ...notifications, app: e.target.checked })
                                    }
                                    className="accent-accent w-4 h-4"
                                />
                                <span>اعلان داخل برنامه</span>
                            </label>
                            <label className="flex items-center gap-2 min-h-[44px]">
                                <input
                                    type="checkbox"
                                    checked={notifications.email}
                                    onChange={(e) =>
                                        setNotifications({ ...notifications, email: e.target.checked })
                                    }
                                    className="accent-accent w-4 h-4"
                                />
                                <span>ایمیل تخفیف‌ها</span>
                            </label>
                        </div>
                    </div>
                </section>
            )}

            {/* ۳. نشانی‌ها */}
            {activeTab === 'addresses' && (
                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="font-black text-sm text-ink">نشانی‌های ذخیره‌شده</h2>
                        <button
                            type="button"
                            onClick={() => {
                                if (showAddressForm) {
                                    setEditingAddressId(null);
                                    setNewTitle('');
                                    setNewDetail('');
                                }
                                setShowAddressForm((prev) => !prev);
                            }}
                            className="kitchen-btn bg-accent text-white text-xs font-black px-4 py-2 min-h-[44px] inline-flex items-center gap-1.5"
                        >
                            {showAddressForm ? <X size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
                            <span>{showAddressForm ? 'بستن فرم' : 'افزودن نشانی جدید'}</span>
                        </button>
                    </div>

                    {showAddressForm && (
                        <form onSubmit={handleSaveAddress} className="kitchen-card p-5 space-y-4">
                            <h3 className="text-xs font-black text-ink">
                                {editingAddressId ? 'ویرایش نشانی' : 'ثبت نشانی جدید'}
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <input
                                    type="text"
                                    required
                                    placeholder="عنوان (مثلاً: خانه)"
                                    value={newTitle}
                                    onChange={(e) => setNewTitle(e.target.value)}
                                    className="bg-canvas border-2 border-ink rounded-lg px-3 py-2.5 text-xs font-bold text-ink"
                                />
                                <select
                                    value={newTag}
                                    onChange={(e) => setNewTag(e.target.value)}
                                    className="bg-canvas border-2 border-ink rounded-lg px-3 py-2.5 text-xs font-bold text-ink"
                                >
                                    <option value="خانه">خانه</option>
                                    <option value="محل کار">محل کار</option>
                                    <option value="سایر">سایر</option>
                                </select>
                                <input
                                    type="text"
                                    required
                                    placeholder="نشانی دقیق پستی"
                                    value={newDetail}
                                    onChange={(e) => setNewDetail(e.target.value)}
                                    className="bg-canvas border-2 border-ink rounded-lg px-3 py-2.5 text-xs font-bold text-ink"
                                />
                            </div>
                            <button
                                type="submit"
                                className="kitchen-btn bg-ink text-white text-xs font-black px-5 py-2.5 min-h-[44px]"
                            >
                                {editingAddressId ? 'ذخیره ویرایش' : 'ثبت نشانی'}
                            </button>
                        </form>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {addresses.map((addr) => (
                            <article
                                key={addr.id}
                                className={`kitchen-card p-4 flex flex-col justify-between gap-3 ${
                                    addr.isDefault ? 'bg-mustard/15' : 'bg-surface'
                                }`}
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="space-y-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="font-black text-sm text-ink">{addr.title}</span>
                                            <span className="bg-canvas border border-ink text-[10px] font-black px-2 py-0.5 rounded">
                                                {addr.tag}
                                            </span>
                                            {addr.isDefault && (
                                                <span className="bg-accent text-white text-[10px] font-black px-2 py-0.5 rounded">
                                                    پیش‌فرض
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs font-medium text-ink-muted">{addr.detail}</p>
                                    </div>

                                    <div className="flex gap-1 shrink-0">
                                        <button
                                            type="button"
                                            onClick={() => handleEditAddress(addr)}
                                            aria-label={`ویرایش ${addr.title}`}
                                            className="min-w-[36px] min-h-[36px] rounded-md border border-ink bg-surface flex items-center justify-center text-ink hover:bg-mustard/30"
                                        >
                                            <Edit3 size={14} aria-hidden="true" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setAddresses((prev) => prev.filter((a) => a.id !== addr.id))
                                            }
                                            aria-label={`حذف ${addr.title}`}
                                            className="min-w-[36px] min-h-[36px] rounded-md border border-ink bg-surface flex items-center justify-center text-accent hover:bg-accent hover:text-white"
                                        >
                                            <Trash2 size={14} aria-hidden="true" />
                                        </button>
                                    </div>
                                </div>

                                {!addr.isDefault && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setAddresses((prev) =>
                                                prev.map((a) => ({ ...a, isDefault: a.id === addr.id }))
                                            )
                                        }
                                        className="text-xs font-black text-accent underline self-start min-h-[36px]"
                                    >
                                        انتخاب به عنوان پیش‌فرض
                                    </button>
                                )}
                            </article>
                        ))}
                    </div>
                </section>
            )}

            {/* ۴. کیف پول */}
            {activeTab === 'wallet' && (
                <section className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div className="kitchen-card bg-ink text-white p-6 flex flex-col justify-between min-h-[160px]">
                            <span className="text-xs font-bold text-canvas/80">موجودی کیف پول</span>
                            <p className="text-2xl font-black text-mustard">
                                {walletBalance.toLocaleString()} <span className="text-xs text-white">تومان</span>
                            </p>
                            <span className="text-[11px] font-bold text-canvas/75">
                                قابل استفاده در تمام سفارش‌ها
                            </span>
                        </div>

                        <form
                            onSubmit={handleChargeWallet}
                            className="md:col-span-2 kitchen-card p-6 flex flex-col justify-between gap-4"
                        >
                            <div>
                                <label htmlFor="wallet-charge" className="text-xs font-black text-ink block mb-2">
                                    افزایش اعتبار کیف پول (تومان)
                                </label>
                                <input
                                    id="wallet-charge"
                                    type="number"
                                    min="10000"
                                    step="10000"
                                    required
                                    placeholder="حداقل ۱۰٬۰۰۰ تومان"
                                    value={chargeAmount}
                                    onChange={(e) => setChargeAmount(e.target.value)}
                                    className="w-full bg-canvas border-2 border-ink rounded-lg px-4 py-2.5 text-xs font-bold text-ink"
                                />
                            </div>
                            <button
                                type="submit"
                                className="kitchen-btn bg-accent hover:bg-accent-hover text-white font-black text-xs py-3 min-h-[44px]"
                            >
                                شارژ کیف پول
                            </button>
                        </form>
                    </div>

                    {/* کدهای تخفیف */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {discounts.map((discount) => (
                            <div
                                key={discount.id}
                                className="kitchen-card p-4 flex items-center justify-between gap-4"
                            >
                                <div className="space-y-1">
                                    <span className="inline-block bg-mustard text-ink border border-ink font-mono font-bold text-xs px-2 py-0.5 rounded">
                                        {discount.code}
                                    </span>
                                    <p className="font-black text-xs text-ink">{discount.description}</p>
                                    <p className="text-[11px] font-bold text-ink-muted">{discount.expiry}</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => handleCopyDiscount(discount.code)}
                                    className="kitchen-btn bg-canvas text-ink text-xs font-black px-3.5 py-2 min-h-[44px] inline-flex items-center gap-1.5 shrink-0"
                                >
                                    {copiedCode === discount.code ? (
                                        <Check size={14} className="text-success" aria-hidden="true" />
                                    ) : (
                                        <Copy size={14} aria-hidden="true" />
                                    )}
                                    <span>{copiedCode === discount.code ? 'کپی شد' : 'کپی کد'}</span>
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* تراکنش‌ها */}
                    <div className="kitchen-card p-6 space-y-3">
                        <h3 className="font-black text-sm text-ink flex items-center gap-2">
                            <ArrowLeftRight size={16} className="text-accent" aria-hidden="true" />
                            <span>تراکنش‌های اخیر</span>
                        </h3>
                        <div className="space-y-2">
                            {transactions.map((t) => (
                                <div
                                    key={t.id}
                                    className="flex justify-between items-center text-xs bg-canvas border-2 border-ink/20 p-3 rounded-lg"
                                >
                                    <span className="font-bold text-ink">
                                        {t.type === 'charge' ? 'افزایش اعتبار' : 'پرداخت سفارش'} ({t.date})
                                    </span>
                                    <span
                                        className={`font-black ${
                                            t.type === 'charge' ? 'text-success' : 'text-ink'
                                        }`}
                                    >
                                        {t.type === 'charge' ? '+' : ''}
                                        {t.amount.toLocaleString()} تومان
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* ۵. علاقه‌مندی‌ها */}
            {activeTab === 'favorites' && (
                <section className="space-y-4">
                    <h2 className="font-black text-sm text-ink flex items-center gap-2">
                        <Heart size={16} className="text-accent fill-accent" aria-hidden="true" />
                        <span>رستوران‌های ذخیره‌شده</span>
                    </h2>
                    {wishlist.length === 0 ? (
                        <div className="kitchen-card p-8 text-center text-xs font-bold text-ink-muted">
                            لیست علاقه‌مندی‌های شما خالی است.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {wishlist.map((rest) => (
                                <div
                                    key={rest.id}
                                    className="kitchen-card p-4 flex items-center justify-between gap-3"
                                >
                                    <div>
                                        <h3 className="font-black text-sm text-ink">{rest.name}</h3>
                                        <p className="text-xs font-bold text-ink-muted mt-1">
                                            {rest.type} | امتیاز {rest.rate}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setWishlist((prev) => prev.filter((w) => w.id !== rest.id))
                                        }
                                        aria-label={`حذف ${rest.name} از علاقه‌مندی‌ها`}
                                        className="min-w-[44px] min-h-[44px] rounded-lg border-2 border-ink bg-canvas flex items-center justify-center text-accent"
                                    >
                                        <Trash2 size={16} aria-hidden="true" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            )}

            {/* ۶. پشتیبانی */}
            {activeTab === 'support' && (
                <section className="space-y-6">
                    <form onSubmit={handleReportSubmit} className="kitchen-card p-6 space-y-4">
                        <h2 className="font-black text-sm text-ink flex items-center gap-2">
                            <AlertTriangle size={16} className="text-accent" aria-hidden="true" />
                            <span>گزارش مشکل سفارش</span>
                        </h2>
                        <select
                            value={reportOrderId}
                            onChange={(e) => setReportOrderId(e.target.value)}
                            aria-label="انتخاب سفارش"
                            className="w-full bg-canvas border-2 border-ink rounded-lg px-3 py-2.5 text-xs font-bold text-ink"
                        >
                            <option value="">انتخاب سفارش مربوطه (اختیاری)...</option>
                            {pastOrders.map((o) => (
                                <option key={o.id} value={o.id}>
                                    {o.restaurantName} ({o.total.toLocaleString()} تومان)
                                </option>
                            ))}
                        </select>
                        <textarea
                            required
                            rows="3"
                            placeholder="توضیحات مشکل را بنویسید..."
                            value={reportText}
                            onChange={(e) => setReportText(e.target.value)}
                            className="w-full bg-canvas border-2 border-ink rounded-lg p-3 text-xs font-bold text-ink resize-none"
                        />
                        <button
                            type="submit"
                            className="kitchen-btn bg-accent hover:bg-accent-hover text-white font-black text-xs px-5 py-3 min-h-[44px]"
                        >
                            ثبت گزارش پشتیبانی
                        </button>
                    </form>

                    <div className="space-y-2.5">
                        <h3 className="font-black text-sm text-ink flex items-center gap-2">
                            <HelpCircle size={16} aria-hidden="true" />
                            <span>پرسش‌های متداول</span>
                        </h3>
                        {FAQS.map((faq, index) => (
                            <div key={index} className="kitchen-card overflow-hidden">
                                <button
                                    type="button"
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    aria-expanded={openFaq === index}
                                    className="w-full p-4 min-h-[48px] text-right flex justify-between items-center text-xs font-black text-ink"
                                >
                                    <span>{faq.q}</span>
                                    <ChevronDown
                                        size={15}
                                        className={`transition-transform ${
                                            openFaq === index ? 'rotate-180' : ''
                                        }`}
                                        aria-hidden="true"
                                    />
                                </button>
                                {openFaq === index && (
                                    <div className="px-4 pb-4 pt-2 border-t-2 border-surface-muted text-xs font-medium text-ink-muted leading-relaxed bg-canvas">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* مودال تغییر شماره با OTP */}
            {showOtpModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="otp-modal-title"
                >
                    <div className="fixed inset-0 bg-ink/60" onClick={() => setShowOtpModal(false)} />
                    <form
                        onSubmit={handleVerifyOtp}
                        className="kitchen-card p-6 max-w-sm w-full relative z-10 space-y-4"
                    >
                        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
                            <h2 id="otp-modal-title" className="font-black text-sm text-ink">
                                تغییر شماره همراه
                            </h2>
                            <button
                                type="button"
                                onClick={() => setShowOtpModal(false)}
                                aria-label="بستن"
                                className="min-w-[36px] min-h-[36px] rounded border-2 border-ink bg-canvas flex items-center justify-center"
                            >
                                <X size={16} aria-hidden="true" />
                            </button>
                        </div>
                        <input
                            type="tel"
                            required
                            pattern="^09\d{9}$"
                            placeholder="09123456789"
                            value={newPhone}
                            onChange={(e) => setNewPhone(e.target.value.replace(/[^\d]/g, ''))}
                            dir="ltr"
                            className="w-full bg-canvas border-2 border-ink rounded-lg px-3 py-2.5 text-xs font-mono font-bold text-center"
                        />
                        <input
                            type="text"
                            required
                            minLength={4}
                            maxLength={5}
                            placeholder="کد تایید"
                            value={otpCode}
                            onChange={(e) => setOtpCode(e.target.value.replace(/[^\d]/g, ''))}
                            dir="ltr"
                            className="w-full bg-canvas border-2 border-ink rounded-lg px-3 py-2.5 text-xs font-mono font-bold text-center tracking-widest"
                        />
                        <button
                            type="submit"
                            className="kitchen-btn w-full bg-accent text-white font-black text-xs py-3 min-h-[44px]"
                        >
                            تایید و ذخیره شماره
                        </button>
                    </form>
                </div>
            )}

            {/* مودال فاکتور */}
            {selectedInvoice && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="invoice-modal-title"
                >
                    <div className="fixed inset-0 bg-ink/60" onClick={() => setSelectedInvoice(null)} />
                    <div className="kitchen-card p-6 max-w-md w-full relative z-10 space-y-4">
                        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
                            <h2 id="invoice-modal-title" className="font-black text-sm text-ink">
                                فاکتور سفارش #{selectedInvoice.id}
                            </h2>
                            <button
                                type="button"
                                onClick={() => setSelectedInvoice(null)}
                                aria-label="بستن فاکتور"
                                className="min-w-[36px] min-h-[36px] rounded border-2 border-ink bg-canvas flex items-center justify-center"
                            >
                                <X size={16} aria-hidden="true" />
                            </button>
                        </div>
                        <div className="text-xs space-y-2.5 font-bold text-ink">
                            <div className="flex justify-between">
                                <span className="text-ink-muted">رستوران:</span>
                                <span>{selectedInvoice.restaurantName}</span>
                            </div>
                            <div className="flex justify-between gap-4">
                                <span className="text-ink-muted shrink-0">اقلام:</span>
                                <span className="text-left">{selectedInvoice.itemsSummary}</span>
                            </div>
                            <div className="border-t-2 border-surface-muted pt-3 flex justify-between text-sm font-black">
                                <span>مبلغ کل:</span>
                                <span className="text-accent">
                                    {selectedInvoice.total.toLocaleString()} تومان
                                </span>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="kitchen-btn w-full bg-ink text-white font-black text-xs py-3 min-h-[44px]"
                        >
                            چاپ فاکتور
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
}