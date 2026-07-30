import { api } from "./client";
import type { PageResponse, Snippet, SnippetSearchResult } from "../types";

export interface SnippetPayload {
  title: string;
  description?: string;
  code: string;
  language: string;
  tags: string[];
}

export async function listSnippets(language?: string, page = 0) {
  const { data } = await api.get<PageResponse<Snippet>>("/snippets", { params: { language, page } });
  return data;
}

export async function getSnippet(id: number) {
  const { data } = await api.get<Snippet>(`/snippets/${id}`);
  return data;
}

export async function createSnippet(payload: SnippetPayload) {
  const { data } = await api.post<Snippet>("/snippets", payload);
  return data;
}

export async function updateSnippet(id: number, payload: SnippetPayload) {
  const { data } = await api.put<Snippet>(`/snippets/${id}`, payload);
  return data;
}

export async function deleteSnippet(id: number) {
  await api.delete(`/snippets/${id}`);
}

export async function searchSnippets(query: string) {
  const { data } = await api.get<SnippetSearchResult[]>("/search", { params: { q: query } });
  return data;
}
