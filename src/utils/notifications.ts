type NotificationType = 'success' | 'error' | 'info' | 'warning';

interface ToastOptions {
  duration?: number;
  position?: 'top' | 'bottom';
}

interface Toast {
  id: string;
  message: string;
  type: NotificationType;
  duration: number;
}

const toasts: Toast[] = [];
let toastContainer: HTMLDivElement | null = null;

const createToastContainer = () => {
  if (toastContainer) return toastContainer;

  toastContainer = document.createElement('div');
  toastContainer.className = 'fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 pointer-events-none';
  document.body.appendChild(toastContainer);
  return toastContainer;
};

const createToastElement = (toast: Toast): HTMLDivElement => {
  const el = document.createElement('div');
  
  const typeStyles = {
    success: 'bg-green-600 text-white',
    error: 'bg-red-600 text-white',
    info: 'bg-blue-600 text-white',
    warning: 'bg-yellow-600 text-white',
  };

  const icons = {
    success: 'fa-check-circle',
    error: 'fa-circle-exclamation',
    info: 'fa-info-circle',
    warning: 'fa-triangle-exclamation',
  };

  el.className = `${typeStyles[toast.type]} px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-[slideIn_0.3s_ease-out] pointer-events-auto`;
  el.innerHTML = `
    <i class="fa-solid ${icons[toast.type]}"></i>
    <span class="text-sm font-medium">${toast.message}</span>
  `;

  return el;
};

const removeToast = (id: string) => {
  const index = toasts.findIndex(t => t.id === id);
  if (index !== -1) {
    toasts.splice(index, 1);
  }
};

export const showToast = (message: string, type: NotificationType = 'info', options: ToastOptions = {}) => {
  const { duration = 3000, position = 'top' } = options;

  const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  const toast: Toast = { id, message, type, duration };
  toasts.push(toast);

  const container = createToastContainer();
  container.className = `fixed ${position === 'top' ? 'top-4' : 'bottom-20'} left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 pointer-events-none`;

  const el = createToastElement(toast);
  container.appendChild(el);

  setTimeout(() => {
    el.style.animation = 'fadeOut 0.3s ease-out forwards';
    setTimeout(() => {
      el.remove();
      removeToast(id);
    }, 300);
  }, duration);
};

export const notify = {
  success: (message: string) => showToast(message, 'success'),
  error: (message: string) => showToast(message, 'error'),
  info: (message: string) => showToast(message, 'info'),
  warning: (message: string) => showToast(message, 'warning'),
};

export const requestNotificationPermission = async (): Promise<boolean> => {
  if ('Notification' in window) {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  return false;
};

export const showBrowserNotification = async (title: string, body: string, icon?: string): Promise<boolean> => {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, { body, icon });
    return true;
  }
  return false;
};