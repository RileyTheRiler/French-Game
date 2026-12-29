import { useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ToastContext, useToast } from './ToastContext';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, Check, AlertCircle, Info } from 'lucide-react';

let toastId = 0;

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);
    const [target, setTarget] = useState(null);
    const timers = useRef(new Map());

    useEffect(() => {
        const running = timers.current;
        return () => {
            running.forEach(timer => clearTimeout(timer));
            running.clear();
        };
    }, []);

    const removeToast = useCallback((id) => {
        clearTimeout(timers.current.get(id));
        timers.current.delete(id);
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    const addToast = useCallback((toast) => {
        const id = toastId++;
        setToasts(prev => [...prev, { id, ...toast }]);

        timers.current.set(id, setTimeout(() => removeToast(id), toast.duration || 4000));
        return id;
    }, [removeToast]);

    // Helper functions
    const showAchievement = useCallback((achievement) => {
        addToast({
            type: 'achievement',
            title: 'Achievement Unlocked!',
            message: achievement.title,
            icon: achievement.icon,
            xp: achievement.xpReward,
            duration: 5000
        });
    }, [addToast]);

    const showSuccess = useCallback((message) => {
        addToast({ type: 'success', message, duration: 3000 });
    }, [addToast]);

    const showError = useCallback((message) => {
        addToast({ type: 'error', message, duration: 4000 });
    }, [addToast]);

    const showInfo = useCallback((message) => {
        addToast({ type: 'info', message, duration: 3000 });
    }, [addToast]);

    // Optimize context value to prevent unnecessary re-renders
    const contextValue = useMemo(() => ({
        addToast,
        setNotificationTarget: setTarget,
        showToast: (message, type = 'info') => addToast({ message, type }),
        removeToast,
        showAchievement,
        showSuccess,
        showError,
        showInfo
    }), [addToast, removeToast, showAchievement, showSuccess, showError, showInfo]);

    return (
        <ToastContext.Provider value={contextValue}>
            {children}
            {target ? createPortal(<ToastContainer inline toasts={toasts} removeToast={removeToast}/>, target)
                : <ToastContainer toasts={toasts} removeToast={removeToast}/>}
        </ToastContext.Provider>
    );
};

// A reading view can reserve space after the last action. Even two
// simultaneous achievements then leave the controls and text available.
export function ReadingNotices() {
    const { setNotificationTarget } = useToast();
    return <div data-reading-notices="" ref={setNotificationTarget}/>;
}

const ToastContainer = ({ toasts, removeToast, inline }) => {
    const still = useReducedMotion() || inline;
    return (
        <div aria-live="polite" aria-relevant="additions" className={inline
            ? "flex flex-col gap-2 items-center"
            : "fixed bottom-4 right-4 z-[100] flex flex-col gap-3 pointer-events-none max-w-[calc(100vw-2rem)]"}>
            <AnimatePresence>
                {toasts.map(toast => (
                    <Toast key={toast.id} still={still} toast={toast} onClose={() => removeToast(toast.id)} />
                ))}
            </AnimatePresence>
        </div>
    );
};

const Toast = ({ toast, onClose, still }) => {
    const getStyles = () => {
        switch (toast.type) {
            case 'achievement':
                return 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-amber-500/50';
            case 'success':
                return 'bg-emerald-500/20 border-emerald-500/50';
            case 'error':
                return 'bg-red-500/20 border-red-500/50';
            default:
                return 'bg-slate-800/90 border-white/10';
        }
    };

    const getIcon = () => {
        switch (toast.type) {
            case 'achievement':
                return <span className="text-2xl">{toast.icon || '🏆'}</span>;
            case 'success':
                return <Check size={20} className="text-emerald-400" />;
            case 'error':
                return <AlertCircle size={20} className="text-red-400" />;
            default:
                return <Info size={20} className="text-blue-400" />;
        }
    };

    return (
        <motion.div
            initial={still ? false : { opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={still ? undefined : { opacity: 0, x: 100, scale: 0.9 }}
            className={`pointer-events-auto min-w-[min(280px,100%)] max-w-full sm:max-w-sm p-4 [overflow-wrap:anywhere] rounded-2xl border backdrop-blur-xl shadow-2xl ${getStyles()}`}
        >
            <div className="flex items-start gap-3">
                <div className="shrink-0 mt-0.5">
                    {getIcon()}
                </div>
                <div className="flex-1 min-w-0">
                    {toast.title && (
                        <p className="text-xs uppercase tracking-wider font-bold text-amber-400 mb-1">
                            {toast.title}
                        </p>
                    )}
                    <p className="text-white font-medium">{toast.message}</p>
                    {toast.xp && (
                        <p className="text-sm text-amber-300 mt-1 font-bold">+{toast.xp} XP</p>
                    )}
                </div>
                <button
                    type="button"
                    aria-label="Dismiss notification"
                    onClick={onClose}
                    className="shrink-0 p-3 -m-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                    <X size={16} className="text-white/60" />
                </button>
            </div>
        </motion.div>
    );
};
