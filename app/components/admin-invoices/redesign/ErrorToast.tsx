"use client";

import { AlertCircle, X } from "lucide-react";
import { useEffect } from "react";
import { createPortal } from "react-dom";

/* A save that doesn't go through: a short notice at the top right, so the
   problem is noticed even when the fields marked in red are off screen.
   It stands in for the real editor's "ERROR" pop-up; the inline errors
   still say what to fix. Closes by itself after a few seconds. */

const ErrorToast = ({ count, onClose }: { count: number; onClose: () => void }) => {
    useEffect(() => {
        const t = window.setTimeout(onClose, 6000);
        return () => window.clearTimeout(t);
    }, [onClose]);

    return createPortal(
        // Under the admin shell's 80px app bar
        <div className="pointer-events-none fixed right-6 top-24 z-[1400] font-inter antialiased" aria-live="assertive">
            <div
                role="alert"
                className="pointer-events-auto flex w-80 items-start gap-3 rounded-xl border border-slate-200 border-l-4 border-l-roman-600 bg-white py-3.5 pl-4 pr-3 shadow-lg"
            >
                <AlertCircle className="mt-0.5 size-5 shrink-0 text-roman-600" aria-hidden />
                <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-900">Invoice not saved</p>
                    <p className="mt-0.5 text-sm text-slate-600">
                        {count === 1 ? "Fix the one thing marked in red, then save again." : `Fix the ${count} things marked in red, then save again.`}
                    </p>
                </div>
                <button
                    type="button"
                    aria-label="Dismiss"
                    onClick={onClose}
                    className="grid size-6 shrink-0 place-items-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                    <X className="size-4" />
                </button>
            </div>
        </div>,
        document.body,
    );
};

export default ErrorToast;
