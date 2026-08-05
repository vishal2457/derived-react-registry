import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { apiClient } from "../../lib/api/client";

const roleSchema = z.object({ id: z.string().uuid(), name: z.string(), description: z.string().nullable(), createdAt: z.string().or(z.date()) });
export type Role = z.infer<typeof roleSchema>;
const rolesKey = ["roles"] as const;
const roleApi = {
  list: async () => z.array(roleSchema).parse((await apiClient.get("/api/v1/roles")).data.data),
  create: async (input: { name: string; description?: string }) => roleSchema.parse((await apiClient.post("/api/v1/roles", input)).data.data),
  assign: async (input: { userId: string; roleId: string }) => { await apiClient.post("/api/v1/roles/assignments", input); },
};

export function useRoles() {
  const cache = useQueryClient();
  const list = useQuery({ queryKey: rolesKey, queryFn: roleApi.list });
  const create = useMutation({ mutationFn: roleApi.create, onSuccess: () => cache.invalidateQueries({ queryKey: rolesKey }) });
  const assign = useMutation({ mutationFn: roleApi.assign });
  return { list, create, assign };
}

export function RolesManager() {
  const [name, setName] = useState("");
  const { list, create } = useRoles();
  return <section><h1>Roles</h1><form onSubmit={(event) => { event.preventDefault(); if (name.trim()) create.mutate({ name: name.trim() }, { onSuccess: () => setName("") }); }}><input aria-label="Role name" value={name} onChange={(event) => setName(event.target.value)} /><button>Add role</button></form><ul>{list.data?.map((role) => <li key={role.id}>{role.name}</li>)}</ul></section>;
}
