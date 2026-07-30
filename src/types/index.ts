export interface AuthenticatedUser {
  id: number;
  username: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: AuthenticatedUser;
}

export interface Snippet {
  id: number;
  title: string;
  description: string | null;
  code: string;
  language: string;
  authorId: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: number;
  snippetId: number;
  userId: number;
  body: string;
  createdAt: string;
}

export interface SnippetSearchResult {
  id: string;
  title: string;
  description: string | null;
  code: string;
  language: string;
  authorId: number | null;
  tags: string[];
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}
