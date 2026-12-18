"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useSearchParams } from "next/navigation";

export type WorkspaceRole = "admin" | "employee";

type ManagementContextValue = {
  role: WorkspaceRole;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
};

const ManagementContext = createContext<ManagementContextValue | null>(null);

export function ManagementProvider({ children }: { children: ReactNode }) {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");

  const roleParam = searchParams.get("role");
  const role: WorkspaceRole = roleParam === "employee" ? "employee" : "admin";

  const value = useMemo(
    () => ({ role, searchQuery, setSearchQuery }),
    [role, searchQuery],
  );

  return (
    <ManagementContext.Provider value={value}>
      {children}
    </ManagementContext.Provider>
  );
}

export function useManagement() {
  const ctx = useContext(ManagementContext);
  if (!ctx) {
    throw new Error("useManagement must be used inside ManagementProvider");
  }
  return ctx;
}
