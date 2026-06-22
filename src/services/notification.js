import { toast } from 'sonner';

const defaultOptions = {
  duration: 4000,
  closeButton: true,
};

export const notificationService = {
  success: (message, options) => {
    toast.success(message, {
      ...defaultOptions,
      ...options,
    });
  },

  error: (message, options) => {
    toast.error(message, {
      ...defaultOptions,
      duration: 5000,
      ...options,
    });
  },

  info: (message, options) => {
    toast.info(message, {
      ...defaultOptions,
      ...options,
    });
  },

  warning: (message, options) => {
    toast.warning(message, {
      ...defaultOptions,
      ...options,
    });
  },

  promise: async (promise, messages) => {
    toast.promise(promise, {
      loading: messages.loading,
      success: messages.success,
      error: messages.error,
      ...defaultOptions,
    });
    return await promise;
  },

  dismiss: (id) => {
    if (id) {
      toast.dismiss(id);
    } else {
      toast.dismiss();
    }
  },
};

export default notificationService;
