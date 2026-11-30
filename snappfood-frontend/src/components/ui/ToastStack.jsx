import React from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ToastStack({ toasts = [], onDismiss }) {
    if (toasts.length === 0) return null;

    return (
        <div
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100%-2.5rem)]"
            dir="rtl"
        >
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={`border-2 border-ink rounded-lg p-3.5 shadow-[4px_4px_0_#111111] flex items-center justify-between gap-3 text-xs font-black ${
                        toast.type === 'error'
                            ? 'bg-accent text-white'
                            : 'bg-ink text-white'
                    }`}
                >
                    <div className="flex items-center gap-2">
                        {toast.type === 'error' ? (
                            <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
                        ) : (
                            <CheckCircle2 size={16} className="text-mustard shrink-0" aria-hidden="true" />
                        )}
                        <span>{toast.message}</span>
                    </div>
                    <button
                        type="button"
                        onClick={() => onDismiss(toast.id)}
                        aria-label="بستن اعلان"
                        className="p-1 hover:text-mustard shrink-0"
                    >
                        <X size={15} aria-hidden="true" />
                    </button>
                </div>
            ))}
        </div>
    );
}