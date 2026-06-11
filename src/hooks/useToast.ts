import { useCallback, useRef, useState } from "react";

const TOAST_TIMEOUT_MS = 2600;

export function useToast() {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<number | undefined>(undefined);

  const showToast = useCallback((nextMessage: string) => {
    window.clearTimeout(timeoutRef.current);
    setMessage(nextMessage);
    setVisible(true);
    timeoutRef.current = window.setTimeout(() => setVisible(false), TOAST_TIMEOUT_MS);
  }, []);

  return { message, visible, showToast };
}
