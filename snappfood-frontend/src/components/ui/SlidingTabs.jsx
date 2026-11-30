import React, { useRef, useEffect, useState } from 'react';

export default function SlidingTabs({ tabs = [], activeId, onChange, ariaLabel = 'تب‌ها' }) {
    const containerRef = useRef(null);
    const [indicator, setIndicator] = useState({ left: 0, width: 0 });

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        const activeBtn = container.querySelector(`[data-tab-id="${activeId}"]`);
        if (activeBtn) {
            setIndicator({
                left: activeBtn.offsetLeft,
                width: activeBtn.offsetWidth
            });
        }
    }, [activeId, tabs]);

    return (
        <div
            ref={containerRef}
            role="tablist"
            aria-label={ariaLabel}
            className="relative inline-flex flex-wrap gap-1 p-1.5 bg-surface border-2 border-ink rounded-lg shadow-[3px_3px_0_#111111]"
        >
            <span
                aria-hidden="true"
                className="absolute top-1.5 bottom-1.5 bg-accent rounded-md border-2 border-ink transition-all duration-200 pointer-events-none"
                style={{ left: `${indicator.left}px`, width: `${indicator.width}px` }}
            />
            {tabs.map((tab) => {
                const isActive = tab.id === activeId;
                return (
                    <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        data-tab-id={tab.id}
                        aria-selected={isActive}
                        onClick={() => onChange(tab.id)}
                        className={`relative z-10 px-4 py-2 min-h-[40px] text-xs font-black rounded-md transition-colors ${
                            isActive ? 'text-white' : 'text-ink hover:text-accent'
                        }`}
                    >
                        {tab.label}
                    </button>
                );
            })}
        </div>
    );
}