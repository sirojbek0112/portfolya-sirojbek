import type {
  AdminDashboardData,
  AuthStatus,
  ContactPlatform,
  Profile,
  Project,
  PublicPortfolioData,
  ResumeConfig,
  SiteSettings,
} from './types';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers ?? {}),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `Xatolik yuz berdi (${res.status})`);
  }
  return data as T;
}

export const api = {
  getPublicPortfolio: () => request<PublicPortfolioData>('/api/portfolio'),

  sendMessage: (payload: {
    senderName: string;
    platform: ContactPlatform;
    contactHandle: string;
    message: string;
  }) =>
    request<{ ok: boolean }>('/api/messages', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getAuthStatus: () => request<AuthStatus>('/api/auth/status'),

  login: (username: string, password: string) =>
    request<{ ok: boolean; username: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),

  logout: () =>
    request<{ ok: boolean }>('/api/auth/logout', {
      method: 'POST',
    }),

  changeCredentials: (payload: {
    newUsername: string;
    currentPassword: string;
    newPassword: string;
  }) =>
    request<{ ok: boolean; username: string }>('/api/auth/change-credentials', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getAdminData: () => request<AdminDashboardData>('/api/admin/data'),

  updateProfile: (profile: Profile) =>
    request<{ profile: Profile }>('/api/admin/profile', {
      method: 'PUT',
      body: JSON.stringify(profile),
    }),

  updateSettings: (settings: SiteSettings) =>
    request<{ settings: SiteSettings }>('/api/admin/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    }),

  updateResume: (resume: ResumeConfig) =>
    request<{ resume: ResumeConfig }>('/api/admin/resume', {
      method: 'PUT',
      body: JSON.stringify(resume),
    }),

  createProject: (project: Omit<Project, 'id' | 'createdAt'>) =>
    request<{ project: Project }>('/api/admin/projects', {
      method: 'POST',
      body: JSON.stringify(project),
    }),

  updateProject: (id: string, project: Partial<Project>) =>
    request<{ project: Project }>(`/api/admin/projects/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(project),
    }),

  deleteProject: (id: string) =>
    request<{ ok: boolean }>(`/api/admin/projects/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  clearStarterProjects: () =>
    request<{ ok: boolean }>('/api/admin/projects-starter', {
      method: 'DELETE',
    }),

  markMessageRead: (id: string, read: boolean) =>
    request<{ ok: boolean }>(`/api/admin/messages/${encodeURIComponent(id)}/read`, {
      method: 'PATCH',
      body: JSON.stringify({ read }),
    }),

  deleteMessage: (id: string) =>
    request<{ ok: boolean }>(`/api/admin/messages/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  uploadImage: (dataUrl: string, fileName: string) =>
    request<{ url: string }>('/api/admin/upload', {
      method: 'POST',
      body: JSON.stringify({ dataUrl, fileName }),
    }),
};
