import { api } from "./client";
import type { AuthResponse } from "../types";

export async function register(username: string, email: string, password: string, displayName?: string) {
  const { data } = await api.post<AuthResponse>("/auth/register", { username, email, password, displayName });
  return data;
}

export async function login(username: string, password: string) {
  const { data } = await api.post<AuthResponse>("/auth/login", { username, password });
  return data;
}
