import { useCallback, useRef, useState } from 'react';

interface Toast {
  id: number;
  message: string;
}

export function useToast() {
  const [toast, setToast] = useState<Toast | null>(null);
  const nextId = useRef(0);

  const showToast = useCallback((message: string) => {
    const id = ++nextId.current;
    setToast({ id, message });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 1500);
  }, []);

  return { toast, showToast };
}
