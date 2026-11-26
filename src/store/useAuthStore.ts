import { create } from 'zustand';
import type {
  AuthResult,
  AuthUser,
  LoginInput,
  RegisterInput,
  StoredUser,
} from '../types/auth';
import { hashPassword } from '../lib/sha256';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { pullProgress } from '../lib/cloudSync';
import {
  GUEST_ID,
  applyProgressSnapshot,
  getProgressSnapshot,
  hasStoredProgress,
  migrateGuestProgress,
  progressKey,
  switchProgressUser,
  useProgressStore,
} from './useProgressStore';
import type { User } from '@supabase/supabase-js';

const USERS_KEY = 'tsa_users';
const SESSION_KEY = 'tsa_session';

type AuthTab = 'login' | 'register';

interface AuthState {
  currentUser: AuthUser | null;
  /** True while a Supabase session is being restored at start-up. */
  restoring: boolean;
  cloudEnabled: boolean;
  authModalOpen: boolean;
  authModalTab: AuthTab;
  openAuthModal: (tab?: AuthTab) => void;
  closeAuthModal: () => void;
  register: (input: RegisterInput) => Promise<AuthResult>;
  login: (input: LoginInput) => Promise<AuthResult>;
  loginWithGoogle: () => Promise<AuthResult>;
  loginAsGuest: () => void;
  logout: () => Promise<void>;
  updateProfile: (patch: { displayName: string; targetScore: number }) => Promise<AuthResult>;
}

function makeGuest(): AuthUser {
  return {
    id: GUEST_ID,
    email: '',
    displayName: 'Khách',
    targetScore: 70,
    isGuest: true,
    provider: 'guest',
    createdAt: new Date().toISOString(),
  };
}

function loadUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as StoredUser[]) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: StoredUser[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function toPublic(u: StoredUser): AuthUser {
  const { passwordHash: _ignored, ...rest } = u;
  void _ignored;
  return rest;
}

function writeSession(userId: string | null, remember: boolean): void {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  if (!userId) return;
  const payload = JSON.stringify({ userId });
  (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, payload);
}

function readSession(): AuthUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const { userId } = JSON.parse(raw) as { userId: string };
    if (userId === GUEST_ID) return makeGuest();
    const found = loadUsers().find((u) => u.id === userId);
    return found ? toPublic(found) : null;
  } catch {
    return null;
  }
}

function newId(): string {
  return `u_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

function validEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function fromSupabaseUser(u: User): AuthUser {
  const meta = (u.user_metadata ?? {}) as Record<string, unknown>;
  const email = u.email ?? '';
  const name =
    (typeof meta.displayName === 'string' && meta.displayName) ||
    (typeof meta.full_name === 'string' && meta.full_name) ||
    (typeof meta.name === 'string' && meta.name) ||
    email.split('@')[0] ||
    'Học viên';
  return {
    id: u.id,
    email,
    displayName: name,
    targetScore: typeof meta.targetScore === 'number' ? meta.targetScore : 70,
    isGuest: false,
    provider: 'supabase',
    createdAt: u.created_at ?? new Date().toISOString(),
  };
}

const initialUser = readSession();
const initialRestoring = isSupabaseConfigured && !initialUser;

// Load the progress of whoever is signed in at start-up (null => empty defaults).
switchProgressUser(initialUser?.id ?? null, initialUser?.provider === 'supabase');

export const useAuthStore = create<AuthState>()((set, get) => {
  /** Activate a Supabase user: migrate guest data if needed, switch store, pull cloud progress. */
  const activateCloudUser = async (user: AuthUser): Promise<void> => {
    const prev = get().currentUser;
    if (prev?.id === user.id) {
      set({ restoring: false });
      return;
    }
    if (prev?.isGuest && !hasStoredProgress(user.id)) migrateGuestProgress(user.id);
    switchProgressUser(user.id, true);
    set({ currentUser: user, restoring: false, authModalOpen: false });
    const remote = await pullProgress(user.id);
    if (remote) {
      const local = getProgressSnapshot();
      const remoteXp = typeof remote.xp === 'number' ? remote.xp : 0;
      if (remoteXp > local.xp) applyProgressSnapshot(remote as Partial<typeof local>);
    }
  };

  if (supabase) {
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) void activateCloudUser(fromSupabaseUser(data.session.user));
      else set({ restoring: false });
    });
    supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        void activateCloudUser(fromSupabaseUser(session.user));
      } else if (event === 'SIGNED_OUT' && get().currentUser?.provider === 'supabase') {
        switchProgressUser(null);
        set({ currentUser: null });
      }
    });
  }

  return {
    currentUser: initialUser,
    restoring: initialRestoring,
    cloudEnabled: isSupabaseConfigured,
    authModalOpen: false,
    authModalTab: 'login',

    openAuthModal: (tab = 'login') => set({ authModalOpen: true, authModalTab: tab }),
    closeAuthModal: () => set({ authModalOpen: false }),

    register: async ({ displayName, email, password, targetScore }) => {
      const name = displayName.trim();
      const mail = email.trim().toLowerCase();
      if (name.length < 2) return { ok: false, error: 'Vui lòng nhập họ và tên (ít nhất 2 ký tự).' };
      if (!validEmail(mail)) return { ok: false, error: 'Email không hợp lệ.' };
      if (password.length < 6) return { ok: false, error: 'Mật khẩu phải có ít nhất 6 ký tự.' };

      if (supabase) {
        const { data, error } = await supabase.auth.signUp({
          email: mail,
          password,
          options: { data: { displayName: name, targetScore } },
        });
        if (error) return { ok: false, error: 'Không thể tạo tài khoản: ' + error.message };
        if (!data.session || !data.user) {
          return {
            ok: true,
            info: 'Đã tạo tài khoản! Hãy kiểm tra email để xác nhận trước khi đăng nhập.',
          };
        }
        await activateCloudUser(fromSupabaseUser(data.user));
        return { ok: true };
      }

      const users = loadUsers();
      if (users.some((u) => u.email === mail)) {
        return { ok: false, error: 'Email này đã được đăng ký. Hãy đăng nhập.' };
      }
      const user: StoredUser = {
        id: newId(),
        email: mail,
        displayName: name,
        targetScore,
        isGuest: false,
        provider: 'local',
        createdAt: new Date().toISOString(),
        passwordHash: await hashPassword(password, mail),
      };
      saveUsers([...users, user]);

      // Carry over everything the user earned as a guest (XP, streak, unlocked lessons...).
      if (get().currentUser?.isGuest) migrateGuestProgress(user.id);
      writeSession(user.id, true);
      switchProgressUser(user.id, false);
      set({ currentUser: toPublic(user), authModalOpen: false });
      return { ok: true };
    },

    login: async ({ identifier, password, remember }) => {
      const id = identifier.trim().toLowerCase();
      if (!id || !password) return { ok: false, error: 'Vui lòng nhập tài khoản và mật khẩu.' };

      if (supabase) {
        if (!validEmail(id)) return { ok: false, error: 'Vui lòng đăng nhập bằng địa chỉ email.' };
        const { data, error } = await supabase.auth.signInWithPassword({ email: id, password });
        if (error || !data.user) {
          return { ok: false, error: 'Email hoặc mật khẩu không chính xác.' };
        }
        await activateCloudUser(fromSupabaseUser(data.user));
        return { ok: true };
      }

      const found = loadUsers().find(
        (u) => u.email === id || u.displayName.trim().toLowerCase() === id
      );
      if (!found) return { ok: false, error: 'Không tìm thấy tài khoản. Hãy kiểm tra lại hoặc tạo tài khoản mới.' };
      const hash = await hashPassword(password, found.email);
      if (hash !== found.passwordHash) return { ok: false, error: 'Mật khẩu không chính xác.' };

      writeSession(found.id, remember);
      switchProgressUser(found.id, false);
      set({ currentUser: toPublic(found), authModalOpen: false });
      return { ok: true };
    },

    loginWithGoogle: async () => {
      if (!supabase) {
        return {
          ok: false,
          error:
            'Đăng nhập Google cần cấu hình Supabase (NEXT_PUBLIC_SUPABASE_URL và NEXT_PUBLIC_SUPABASE_ANON_KEY). Hiện ứng dụng đang chạy ở chế độ Local Auth — hãy dùng email hoặc tài khoản Khách.',
        };
      }
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin },
      });
      return error ? { ok: false, error: 'Không thể kết nối Google: ' + error.message } : { ok: true };
    },

    loginAsGuest: () => {
      writeSession(GUEST_ID, true);
      switchProgressUser(GUEST_ID, false);
      set({ currentUser: makeGuest(), authModalOpen: false });
    },

    logout: async () => {
      if (supabase && get().currentUser?.provider === 'supabase') {
        await supabase.auth.signOut();
      }
      writeSession(null, false);
      switchProgressUser(null);
      set({ currentUser: null, authModalOpen: false });
    },

    updateProfile: async ({ displayName, targetScore }) => {
      const user = get().currentUser;
      const name = displayName.trim();
      if (!user || user.isGuest) return { ok: false, error: 'Hãy tạo tài khoản để chỉnh sửa hồ sơ.' };
      if (name.length < 2) return { ok: false, error: 'Tên hiển thị phải có ít nhất 2 ký tự.' };

      if (supabase && user.provider === 'supabase') {
        const { error } = await supabase.auth.updateUser({ data: { displayName: name, targetScore } });
        if (error) return { ok: false, error: error.message };
      } else {
        const users = loadUsers().map((u) =>
          u.id === user.id ? { ...u, displayName: name, targetScore } : u
        );
        saveUsers(users);
      }
      set({ currentUser: { ...user, displayName: name, targetScore } });
      return { ok: true, info: 'Đã lưu thay đổi.' };
    },
  };
});

/** Permanently wipe the progress of the signed-in account (used in account settings). */
export function resetCurrentUserProgress(): void {
  useProgressStore.getState().resetProgress();
}

export { progressKey };
