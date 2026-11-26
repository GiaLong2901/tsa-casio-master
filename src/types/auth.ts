export type AuthProvider = 'local' | 'supabase' | 'guest';

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  /** e.g. 70, 80, 90 */
  targetScore: number;
  isGuest: boolean;
  provider: AuthProvider;
  createdAt: string;
}

export interface StoredUser extends AuthUser {
  passwordHash: string;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
  info?: string;
}

export interface RegisterInput {
  displayName: string;
  email: string;
  password: string;
  targetScore: number;
}

export interface LoginInput {
  identifier: string;
  password: string;
  remember: boolean;
}

export interface ExamAttempt {
  id: string;
  examId: string;
  score: number;
  totalQuestions: number;
  timeSpentSec: number;
  completedAt: string;
}
