import React, { useState, useEffect, useRef } from 'react';
import { X, Phone, Lock, User, Eye, EyeOff } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onLoginSuccess }) {
    const [isLoginTab, setIsLoginTab] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [isOtpStep, setIsOtpStep] = useState(false);
    const [otpValues, setOtpValues] = useState(['', '', '', '', '']);

    const otpRefs = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)];

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    useEffect(() => {
        setPassword('');
        setFullName('');
        setPhone('');
        setShowPassword(false);
        setIsOtpStep(false);
        setOtpValues(['', '', '', '', '']);
    }, [isLoginTab, isOpen]);

    if (!isOpen) return null;

    const completeAuth = () => {
        if (onLoginSuccess) {
            onLoginSuccess({
                name: isLoginTab ? 'کاربر اسنپ‌فود' : fullName.trim() || 'کاربر جدید',
                phone
            });
        }
        onClose();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsOtpStep(true);
        setTimeout(() => otpRefs[0].current?.focus(), 50);
    };

    const handleOtpChange = (index, value) => {
        if (value && !/^\d+$/.test(value)) return;
        const nextOtp = [...otpValues];
        const lastChar = value.slice(-1);
        nextOtp[index] = lastChar;
        setOtpValues(nextOtp);

        if (lastChar && index < 4) {
            otpRefs[index + 1].current?.focus();
        }
        if (nextOtp.join('').length === 5) {
            completeAuth();
        }
    };

    const handleOtpKeyDown = (index, e) => {
        if (e.key === 'Backspace') {
            const nextOtp = [...otpValues];
            if (!otpValues[index] && index > 0) {
                nextOtp[index - 1] = '';
                setOtpValues(nextOtp);
                otpRefs[index - 1].current?.focus();
            } else {
                nextOtp[index] = '';
                setOtpValues(nextOtp);
            }
        }
    };

    const handleOtpPaste = (e) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').trim();
        if (/^\d{5}$/.test(pasted)) {
            setOtpValues(pasted.split(''));
            otpRefs[4].current?.focus();
            completeAuth();
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            dir="rtl"
        >
            <div className="fixed inset-0 bg-ink/60" onClick={onClose} />

            <div className="kitchen-card w-full max-w-md p-6 sm:p-7 relative z-10">
                <div className="flex items-center justify-between border-b-2 border-ink pb-4 mb-5">
                    <h2 id="auth-modal-title" className="text-lg font-black text-ink">
                        {isOtpStep
                            ? 'تایید شماره همراه'
                            : isLoginTab
                                ? 'ورود به حساب کاربری'
                                : 'ساخت حساب جدید'}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="بستن پنجره ورود"
                        className="min-w-[44px] min-h-[44px] rounded-lg border-2 border-ink bg-canvas flex items-center justify-center text-ink"
                    >
                        <X size={18} aria-hidden="true" />
                    </button>
                </div>

                {!isOtpStep ? (
                    <>
                        <div className="grid grid-cols-2 gap-2 mb-5">
                            <button
                                type="button"
                                onClick={() => setIsLoginTab(true)}
                                aria-pressed={isLoginTab}
                                className={`min-h-[44px] rounded-lg border-2 border-ink text-xs font-black ${
                                    isLoginTab ? 'bg-ink text-white' : 'bg-canvas text-ink'
                                }`}
                            >
                                ورود
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsLoginTab(false)}
                                aria-pressed={!isLoginTab}
                                className={`min-h-[44px] rounded-lg border-2 border-ink text-xs font-black ${
                                    !isLoginTab ? 'bg-ink text-white' : 'bg-canvas text-ink'
                                }`}
                            >
                                ثبت‌نام
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {!isLoginTab && (
                                <div>
                                    <label htmlFor="auth-fullname" className="block text-xs font-black text-ink mb-1.5">
                                        نام و نام خانوادگی
                                    </label>
                                    <div className="relative flex items-center">
                                        <User size={16} className="absolute right-3 text-ink-muted" aria-hidden="true" />
                                        <input
                                            id="auth-fullname"
                                            type="text"
                                            required
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            placeholder="نام کامل خود را وارد کنید"
                                            className="w-full bg-canvas border-2 border-ink rounded-lg pr-10 pl-3 py-2.5 text-sm font-bold text-ink"
                                        />
                                    </div>
                                </div>
                            )}

                            <div>
                                <label htmlFor="auth-phone" className="block text-xs font-black text-ink mb-1.5">
                                    شماره موبایل
                                </label>
                                <div className="relative flex items-center">
                                    <Phone size={16} className="absolute right-3 text-ink-muted" aria-hidden="true" />
                                    <input
                                        id="auth-phone"
                                        type="tel"
                                        required
                                        pattern="^09\d{9}$"
                                        title="شماره موبایل ۱۱ رقمی معتبر وارد کنید (مانند 09123456789)"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ''))}
                                        placeholder="09123456789"
                                        className="w-full bg-canvas border-2 border-ink rounded-lg pr-10 pl-3 py-2.5 text-sm font-mono font-bold text-left text-ink"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="auth-password" className="block text-xs font-black text-ink mb-1.5">
                                    رمز عبور
                                </label>
                                <div className="relative flex items-center">
                                    <Lock size={16} className="absolute right-3 text-ink-muted" aria-hidden="true" />
                                    <input
                                        id="auth-password"
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        minLength={6}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="حداقل ۶ کاراکتر"
                                        className="w-full bg-canvas border-2 border-ink rounded-lg pr-10 pl-12 py-2.5 text-sm font-mono font-bold text-left text-ink"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        aria-label={showPassword ? 'مخفی کردن رمز عبور' : 'نمایش رمز عبور'}
                                        className="absolute left-2 min-w-[36px] min-h-[36px] flex items-center justify-center text-ink-muted hover:text-ink"
                                    >
                                        {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="kitchen-btn w-full bg-accent hover:bg-accent-hover text-white font-black text-sm py-3.5 min-h-[48px]"
                            >
                                {isLoginTab ? 'دریافت کد تایید و ورود' : 'ادامه و تایید شماره'}
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="space-y-6 text-center py-2">
                        <p className="text-xs font-bold text-ink-muted">
                            کد ۵ رقمی ارسال‌شده به شماره <strong className="font-mono text-ink">{phone}</strong> را وارد کنید.
                        </p>

                        <div className="flex justify-center gap-2.5" dir="ltr">
                            {otpValues.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={otpRefs[index]}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    aria-label={`رقم ${index + 1} کد تایید`}
                                    value={digit}
                                    onChange={(e) => handleOtpChange(index, e.target.value)}
                                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                                    onPaste={handleOtpPaste}
                                    className="w-12 h-14 text-center text-xl font-mono font-bold rounded-lg border-2 border-ink bg-canvas text-ink focus:bg-surface"
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsOtpStep(false)}
                            className="text-xs font-black text-accent underline min-h-[44px] px-3"
                        >
                            اصلاح شماره موبایل
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}