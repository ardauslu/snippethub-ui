import { api } from "./client";
import type { Comment, PageResponse } from "../types";

export async function likeSnippet(id: number) {
  const { data } = await api.post<number>(`/snippets/${id}/likes`);
  return data;
}

export async function unlikeSnippet(id: number) {
  const { data } = await api.delete<number>(`/snippets/${id}/likes`);
  return data;
}

export async function likeCount(id: number) {
  const { data } = await api.get<number>(`/snippets/${id}/likes`);
  return data;
}

export async function favoriteSnippet(id: number) {
  await api.post(`/snippets/${id}/favorite`);
}

export async function unfavoriteSnippet(id: number) {
  await api.delete(`/snippets/${id}/favorite`);
}

export async function addComment(id: number, body: string) {
  const { data } = await api.post<Comment>(`/snippets/${id}/comments`, { body });
  return data;
}

export async function listComments(id: number, page = 0) {
  const { data } = await api.get<PageResponse<Comment>>(`/snippets/${id}/comments`, { params: { page } });
  return data;
}

export interface FavoriteRecord {
  snippetId: number;
  createdAt: string;
}

export async function listMyFavorites() {
  const { data } = await api.get<PageResponse<FavoriteRecord>>("/favorites");
  return data;
}
