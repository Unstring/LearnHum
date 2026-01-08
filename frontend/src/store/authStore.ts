import { create } from 'zustand';
import type { User } from '../types';
import { localStorage, sessionStorage, cookies, STORAGE_KEYS } from '../utils/storage';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  rememberMe: boolean;
  
  setUser: (user: User) => void;
  setTokens: (accessToken: string, refreshToken: string) => void;
  setRememberMe: (remember: boolean) => void;
  login: (user: User, accessToken: string, refreshToken: string, rememberMe?: boolean) => void;
  logout: () => void;
  initializeAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  rememberMe: false,

  setUser: (user) => set({ user }),

  setTokens: (accessToken, refreshToken) => {
    set({ accessToken, refreshToken });
    
    // Store in appropriate storage based on rememberMe
    const rememberMe = useAuthStore.getState().rememberMe;
    const storage = rememberMe ? localStorage : sessionStorage;
    
    storage.set(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
    storage.set(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
    
    // Also set in cookies for additional security
    cookies.set(STORAGE_KEYS.ACCESS_TOKEN, accessToken, { expires: rememberMe ? 7 : undefined });
  },

  setRememberMe: (remember) => {
    set({ rememberMe: remember });
    localStorage.set(STORAGE_KEYS.REMEMBER_ME, remember);
  },

  login: (user, accessToken, refreshToken, rememberMe = false) => {
    set({
      user,
      accessToken,
      refreshToken,
      isAuthenticated: true,
      rememberMe,
    });

    const storage = rememberMe ? localStorage : sessionStorage;
    
    storage.set(STORAGE_KEYS.USER, user);
    storage.set(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
    storage.set(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
    localStorage.set(STORAGE_KEYS.REMEMBER_ME, rememberMe);
    localStorage.set(STORAGE_KEYS.LAST_LOGIN, new Date().toISOString());
    
    // Set cookies
    cookies.set(STORAGE_KEYS.ACCESS_TOKEN, accessToken, { expires: rememberMe ? 7 : undefined });
  },

  logout: () => {
    set({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
    });

    // Clear all storage
    localStorage.remove(STORAGE_KEYS.USER);
    localStorage.remove(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.remove(STORAGE_KEYS.REFRESH_TOKEN);
    sessionStorage.remove(STORAGE_KEYS.USER);
    sessionStorage.remove(STORAGE_KEYS.ACCESS_TOKEN);
    sessionStorage.remove(STORAGE_KEYS.REFRESH_TOKEN);
    cookies.remove(STORAGE_KEYS.ACCESS_TOKEN);
  },

  initializeAuth: () => {
    const rememberMe = localStorage.get<boolean>(STORAGE_KEYS.REMEMBER_ME) || false;
    const storage = rememberMe ? localStorage : sessionStorage;

    const user = storage.get<User>(STORAGE_KEYS.USER);
    const accessToken = storage.get<string>(STORAGE_KEYS.ACCESS_TOKEN) || cookies.get(STORAGE_KEYS.ACCESS_TOKEN);
    const refreshToken = storage.get<string>(STORAGE_KEYS.REFRESH_TOKEN);

    if (user && accessToken && refreshToken) {
      set({
        user,
        accessToken,
        refreshToken,
        isAuthenticated: true,
        rememberMe,
      });
    }
  },
}));

// Initialize auth on app load
useAuthStore.getState().initializeAuth();
