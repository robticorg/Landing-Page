import type { ReactNode } from "react";
import type { ToastController } from "../../../types/ui";
import { Background } from "../Background/Background";
import { Footer } from "../Footer/Footer";
import { Navbar } from "../Navbar/Navbar";
// import { SystemBar } from "../SystemBar/SystemBar";
import { Toast } from "../../ui/Toast/Toast";

type AppShellProps = {
  children: ReactNode;
  toast: ToastController;
};

export function AppShell({ children, toast }: AppShellProps) {
  return (
    <>
      <Background />
      <Navbar toast={toast} />
      {children}
      <Footer toast={toast} />
      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
