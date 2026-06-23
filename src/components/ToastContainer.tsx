import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { registerToastListener } from '../lib/toast';

interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    registerToastListener((message, type) => {
      const id = Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, message, type }]);

      // Auto-dismiss toast after 4.5 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 4500);
    });
  }, []);

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          let Icon = Info;
          let iconColor = 'text-blue-400';
          let borderColor = 'border-blue-500/20';
          let glowColor = 'shadow-blue-500/5';

          if (toast.type === 'success') {
            Icon = CheckCircle;
            iconColor = 'text-emerald-400';
            borderColor = 'border-emerald-500/20';
            glowColor = 'shadow-emerald-500/5';
          } else if (toast.type === 'error') {
            Icon = AlertCircle;
            iconColor = 'text-red-400';
            borderColor = 'border-red-500/20';
            glowColor = 'shadow-red-500/5';
          }

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.15 } }}
              className={`pointer-events-auto w-full bg-[#121212]/95 backdrop-blur-md border ${borderColor} rounded-2xl p-4 flex items-start gap-3 shadow-2xl ${glowColor}`}
            >
              <div className={`mt-0.5 shrink-0 ${iconColor}`}>
                <Icon className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0 pr-2">
                <p className="text-xs text-neutral-200 font-medium leading-relaxed break-words">
                  {toast.message}
                </p>
              </div>

              <button
                onClick={() => removeToast(toast.id)}
                className="shrink-0 p-1 rounded-lg text-neutral-500 hover:text-white hover:bg-neutral-800 transition-all cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
