import { create } from 'zustand';
import { authApi } from '@/api/client';

interface AdminState {
  isLoading: boolean;
  user: { id: string; email: string } | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  setUser: (user: { id: string; email: string } | null) => void;
}

export const useAdminStore = create<AdminState>()((set) => ({
  isLoading: false,
  user: null,

  setUser: (user) => set({ user }),

  login: async (email, password) => {
    set({ isLoading: true });
    const res = await authApi.login(email, password);

    if (!res.success || !res.data?.user) {
      set({ isLoading: false });
      return { success: false, error: res.error || 'Login failed' };
    }

    set({
      isLoading: false,
      user: { id: res.data.user.id, email: res.data.user.email },
    });
    return { success: true };
  },

  logout: async () => {
    await authApi.logout();
    set({ user: null });
  },
}));
