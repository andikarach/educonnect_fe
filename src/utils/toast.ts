// utils/toast.ts
import { toast, Bounce } from "react-toastify";

export const showSuccessToast = (message: string, onClose?: () => void) => {
  toast.success(message, {
    position: "top-right",
    autoClose: 1000,
    theme: "light",
    transition: Bounce,
    ...(onClose && { onClose }),
  });
};

export const showErrorToast = (message: string) => {
  toast.error(message, {
    position: "top-right",
    autoClose: 1000,
    theme: "colored",
    transition: Bounce,
  });
};
