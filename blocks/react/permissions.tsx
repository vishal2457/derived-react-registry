import { type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../lib/api/client";

export type Action = "create" | "view" | "update" | "delete";
export type Permission = { resource: string; action: Action };

async function loadPermissions(): Promise<Permission[]> {
  return (await apiClient.get<{ data: Permission[] }>("/api/v1/permissions/me")).data.data;
}

export function usePermission(resource: string, action: Action) {
  const query = useQuery({ queryKey: ["permissions", "me"], queryFn: loadPermissions, staleTime: 60_000 });
  return { ...query, allowed: query.data?.some((permission) => permission.resource === resource && permission.action === action) ?? false };
}

export function PermissionGate({ resource, action, children, fallback = null }: { resource: string; action: Action; children: ReactNode; fallback?: ReactNode }) {
  const { allowed, isPending } = usePermission(resource, action);
  if (isPending) return null;
  return allowed ? <>{children}</> : <>{fallback}</>;
}
