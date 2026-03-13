import './Toast.css';

interface ToastProps {
  message: string;
}

export function Toast({ message }: ToastProps) {
  return (
    <div className="toast" role="alert">
      {message}
    </div>
  );
}
