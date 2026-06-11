import { AppRoutes } from "./App.routes";
import { AppShell } from "../components/layout/AppShell/AppShell";
import { useMotionGuard } from "../hooks/useMotionGuard";
import { useToast } from "../hooks/useToast";

export function App() {
  useMotionGuard();
  const toast = useToast();

  return (
    <AppShell toast={toast}>
      <AppRoutes />
    </AppShell>
  );
}
