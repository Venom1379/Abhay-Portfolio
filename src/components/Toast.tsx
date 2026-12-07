import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div className="toast-bar" role="status" aria-live="polite">
      <Check size={15} color="#10b981" />
      <span>{message}</span>
    </div>
  );
}
