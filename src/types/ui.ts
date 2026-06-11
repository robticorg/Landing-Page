import type { ReactNode } from "react";

export type ToastController = {
  message: string;
  visible: boolean;
  showToast: (message: string) => void;
};

export type ChildrenProps = {
  children: ReactNode;
};
