import { useEffect, useState } from 'react';

type ToastProps = {
  message: string;
  id: number;
};

export const showToast = (message: string) => {
  window.dispatchEvent(new CustomEvent('show-toast', { detail: message }));
};

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastProps[]>([]);

  useEffect(() => {
    const handleToast = (e: Event) => {
      const customEvent = e as CustomEvent;
      const id = Date.now();
      setToasts((prev) => [...prev, { message: customEvent.detail, id }]);
      
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3000);
    };

    window.addEventListener('show-toast', handleToast);
    return () => window.removeEventListener('show-toast', handleToast);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="bg-gray-900 text-white px-4 py-3 rounded shadow-lg flex items-center justify-between text-sm animate-in slide-in-from-bottom-5 fade-in duration-300"
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
}
