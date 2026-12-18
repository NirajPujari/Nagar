import { Suspense } from "react";
import { ManagementProvider } from "@/components/management/ManagementContext";
import { ManagementShell } from "@/components/management/ManagementShell";

export default function ManagementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-paper p-8 font-sans text-sm text-muted-ink">
          Loading workspace…
        </div>
      }
    >
      <ManagementProvider>
        <ManagementShell>{children}</ManagementShell>
      </ManagementProvider>
    </Suspense>
  );
}
