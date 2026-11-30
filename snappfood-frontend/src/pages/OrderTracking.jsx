import React, { useState, useEffect } from 'react';
import { ChefHat, Bike, PackageCheck, Clock, ShieldCheck, MapPin } from 'lucide-react';

const STEPS = [
    { id: 1, label: 'تایید و آماده‌سازی', desc: 'رستوران در حال آماده‌سازی سفارش شماست', icon: ChefHat },
    { id: 2, label: 'تحویل به پیک', desc: 'سفیر سفارش را تحویل گرفته و در مسیر است', icon: Bike },
    { id: 3, label: 'تحویل سفارش', desc: 'سفارش با موفقیت تحویل داده شد', icon: PackageCheck }
];

export default function OrderTracking({ orderDetails, onBackToHome }) {
    const [currentStep, setCurrentStep] = useState(1);
    const [timeLeft, setTimeLeft] = useState(25);
    const [progressPercent, setProgressPercent] = useState(25);

    useEffect(() => {
        if (currentStep >= 3) return;
        const timer = setTimeout(() => {
            if (currentStep === 1) {
                setCurrentStep(2);
                setTimeLeft(12);
                setProgressPercent(65);
            } else if (currentStep === 2) {
                setCurrentStep(3);
                setTimeLeft(0);
                setProgressPercent(100);
            }
        }, 10000);
        return () => clearTimeout(timer);
    }, [currentStep]);

    return (
        <main className="min-h-screen bg-canvas text-ink py-10 px-4" dir="rtl">
            <div className="max-w-3xl mx-auto space-y-6">
                {/* هدر وضعیت زمان */}
                <section className="kitchen-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-mustard border-2 border-ink rounded-lg flex items-center justify-center text-ink shrink-0">
                            <Clock size={26} aria-hidden="true" />
                        </div>
                        <div>
                            <h1 className="font-black text-xl sm:text-2xl text-ink">
                                {timeLeft > 0 ? `حدود ${timeLeft} دقیقه تا تحویل` : 'سفارش تحویل داده شد'}
                            </h1>
                            <p className="text-xs font-bold text-ink-muted mt-1">
                                کد سفارش: <span className="font-mono text-ink">#{orderDetails?.id || 'SF-9482'}</span>
                            </p>
                        </div>
                    </div>

                    <span className="bg-success text-white border-2 border-ink font-black text-xs px-3.5 py-2 rounded-md inline-flex items-center gap-1.5">
                        <ShieldCheck size={15} aria-hidden="true" />
                        <span>پرداخت تایید شد</span>
                    </span>
                </section>

                {/* نوار پیشرفت و مراحل */}
                <section className="kitchen-card p-6 space-y-6">
                    <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-black">
                            <span>پیشرفت سفارش</span>
                            <span className="font-mono text-accent">{progressPercent}%</span>
                        </div>
                        <div className="w-full h-4 bg-canvas border-2 border-ink rounded-md overflow-hidden">
                            <div
                                className="h-full bg-accent transition-all duration-500"
                                style={{ width: `${progressPercent}%` }}
                            />
                        </div>
                    </div>

                    <ol className="space-y-4">
                        {STEPS.map((step) => {
                            const IconComponent = step.icon;
                            const isDone = currentStep >= step.id;
                            const isCurrent = currentStep === step.id;
                            return (
                                <li
                                    key={step.id}
                                    className={`p-4 rounded-lg border-2 flex items-center gap-4 ${
                                        isCurrent
                                            ? 'border-accent bg-accent/5'
                                            : isDone
                                                ? 'border-ink bg-canvas'
                                                : 'border-ink/20 bg-surface opacity-60'
                                    }`}
                                >
                                    <div
                                        className={`w-11 h-11 rounded-md border-2 border-ink flex items-center justify-center shrink-0 ${
                                            isCurrent
                                                ? 'bg-accent text-white'
                                                : isDone
                                                    ? 'bg-ink text-white'
                                                    : 'bg-canvas text-ink-muted'
                                        }`}
                                    >
                                        <IconComponent size={20} aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h2 className="text-sm font-black text-ink">{step.label}</h2>
                                        <p className="text-xs font-bold text-ink-muted mt-0.5">{step.desc}</p>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>

                    <div className="pt-4 border-t-2 border-surface-muted flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-2 text-xs font-bold text-ink-muted">
                            <MapPin size={16} className="text-accent shrink-0" aria-hidden="true" />
                            <span>
                                مقصد: <strong className="text-ink">{orderDetails?.address?.title || 'خانه (اصلی)'}</strong>
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={onBackToHome}
                            className="kitchen-btn bg-ink text-white text-xs font-black px-5 py-3 min-h-[44px] w-full sm:w-auto"
                        >
                            بازگشت به صفحه اصلی
                        </button>
                    </div>
                </section>
            </div>
        </main>
    );
}