import React, { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmModal({ isOpen, title, message, confirmLabel = 'تایید', onConfirm, onCancel }) {
    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onCancel();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onCancel]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-modal-title"
            dir="rtl"
        >
            <div className="fixed inset-0 bg-ink/60" onClick={onCancel} />
            <div className="kitchen-card w-full max-w-md p-6 relative z-10 space-y-4">
                <div className="flex items-center justify-between border-b-2 border-ink pb-3">
                    <h2 id="confirm-modal-title" className="font-black text-base text-ink flex items-center gap-2">
                        <AlertTriangle size={18} className="text-accent" aria-hidden="true" />
                        <span>{title}</span>
                    </h2>
                    <button
                        type="button"
                        onClick={onCancel}
                        aria-label="بستن"
                        className="min-w-[36px] min-h-[36px] rounded-md border-2 border-ink bg-canvas flex items-center justify-center"
                    >
                        <X size={16} aria-hidden="true" />
                    </button>
                </div>

                <p className="text-xs font-bold text-ink-muted leading-relaxed">{message}</p>

                <div className="flex justify-end gap-2.5 pt-2">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="kitchen-btn bg-canvas text-ink text-xs font-black px-4 py-2.5 min-h-[44px]"
                    >
                        انصراف
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        className="kitchen-btn bg-accent hover:bg-accent-hover text-white text-xs font-black px-5 py-2.5 min-h-[44px]"
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}