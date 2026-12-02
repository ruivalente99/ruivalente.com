"use client";

import { useHydrated } from "@/lib/hooks/useHydrated";

interface ClientWrapperProps {
  children: React.ReactNode;
}

export function ClientWrapper({ children }: ClientWrapperProps) {
  const mounted = useHydrated();

  if (!mounted) {
    return null;
  }

  return <>{children}</>;
}
