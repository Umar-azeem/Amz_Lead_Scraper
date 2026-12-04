import type { ReactNode } from "react";
import { LeadsProvider } from "@/lib/leads-store";
import { ToastProvider } from "@/components/common/toast";
import { AppShell } from "@/components/layout/AppShell";

/** Global providers + dashboard chrome. Rendered once from the root route. */
export function AppRoot({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <LeadsProvider>
        <AppShell>{children}</AppShell>
      </LeadsProvider>
    </ToastProvider>
  );
}
