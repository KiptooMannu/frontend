import { toast } from 'sonner';

/**
 * Show a success toast notification
 * @param message - The message to display
 * @param description - Optional longer description
 */
export const showSuccess = (message: string, description?: string) => {
  toast.success(message, {
    description,
    position: 'top-right',
  });
};

/**
 * Show an error toast notification
 * @param message - The message to display
 * @param description - Optional longer description
 */
export const showError = (message: string, description?: string) => {
  toast.error(message, {
    description,
    position: 'top-right',
  });
};

/**
 * Show an info toast notification
 * @param message - The message to display
 * @param description - Optional longer description
 */
export const showInfo = (message: string, description?: string) => {
  toast.info(message, {
    description,
    position: 'top-right',
  });
};

/**
 * Show a warning toast notification
 * @param message - The message to display
 * @param description - Optional longer description
 */
export const showWarning = (message: string, description?: string) => {
  toast.warning(message, {
    description,
    position: 'top-right',
  });
};

/**
 * Show a loading/promise toast that updates based on promise resolution
 * @param promise - Promise to track
 * @param messages - Object with success, error, and loading messages
 */
export const showPromise = <T,>(
  promise: Promise<T>,
  messages: {
    loading: string;
    success: string;
    error: string;
  }
) => {
  return toast.promise(promise, {
    loading: messages.loading,
    success: messages.success,
    error: messages.error,
    position: 'top-right',
  });
};
