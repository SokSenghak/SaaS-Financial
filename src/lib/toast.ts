type ToastType = 'success' | 'info' | 'error';
type ToastCallback = (message: string, type: ToastType) => void;

let toastListener: ToastCallback | null = null;

export function registerToastListener(callback: ToastCallback) {
  toastListener = callback;
}

export function showToast(message: string, type: ToastType = 'info') {
  if (toastListener) {
    toastListener(message, type);
  } else {
    // Elegant standard fallback
    console.warn(`[Toast]: ${message} (${type})`);
  }
}
