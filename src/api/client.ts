const rawApiUrl = import.meta.env.VITE_API_URL;

if (!rawApiUrl) {
  throw new Error('Missing VITE_API_URL environment variable');
}

export const API_BASE_URL = rawApiUrl.replace(/\/+$/, '');

export interface ApiBlogPost {
  id: string;
  thumbnail_url: string | null;
  slug: string;
  meta_title: string | null;
  meta_description: string | null;
  header: string;
  sub_header: string | null;
  body: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  read_time_minutes: number | null;
}

export interface BlogPostPayload {
  header: string;
  slug: string;
  meta_title: string | null;
  meta_description: string | null;
  sub_header: string | null;
  body: string;
  thumbnail_url: string | null;
  read_time_minutes: number | null;
  published: boolean;
  published_at: string | null;
}

export interface AdminUser {
  id: string;
  email: string;
  role: string;
}

interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  error?: string;
}

async function apiRequest<T>(
  path: string,
  init: RequestInit = {}
): Promise<ApiEnvelope<T>> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      ...(init.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(init.headers || {}),
    },
  });

  let payload: ApiEnvelope<T>;
  try {
    payload = (await res.json()) as ApiEnvelope<T>;
  } catch {
    payload = { success: false, error: `Unexpected response (${res.status})` };
  }

  if (!res.ok || !payload.success) {
    return {
      success: false,
      error: payload.error || `Request failed (${res.status})`,
    };
  }

  return payload;
}

export const authApi = {
  login: (email: string, password: string) =>
    apiRequest<{ user: AdminUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  logout: () =>
    apiRequest<void>('/api/auth/logout', {
      method: 'POST',
    }),

  me: () => apiRequest<{ user: AdminUser | null }>('/api/auth/me'),
};

export const postsApi = {
  listPublished: (page: number = 0, pageSize: number = 6) =>
    apiRequest<ApiBlogPost[]>(
      `/api/posts?page=${encodeURIComponent(page)}&pageSize=${encodeURIComponent(pageSize)}`
    ),

  countPublished: () => apiRequest<{ count: number }>('/api/posts/count'),

  getPublishedBySlug: (slug: string) =>
    apiRequest<ApiBlogPost>(`/api/posts/${encodeURIComponent(slug)}`),

  listAllAdmin: () => apiRequest<ApiBlogPost[]>('/api/admin/posts'),

  create: (post: BlogPostPayload) =>
    apiRequest<ApiBlogPost>('/api/admin/posts', {
      method: 'POST',
      body: JSON.stringify(post),
    }),

  update: (id: string, post: BlogPostPayload) =>
    apiRequest<ApiBlogPost>(`/api/admin/posts/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(post),
    }),

  remove: (id: string) =>
    apiRequest<void>(`/api/admin/posts/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiRequest<{ id: string; url: string }>('/api/admin/upload', {
      method: 'POST',
      body: formData,
    });
  },
};
