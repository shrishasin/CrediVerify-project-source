const USERS_KEY = 'crediverify_demo_users';
const SESSION_KEY = 'crediverify_demo_session';

export interface DemoUser {
  email: string;
  password: string;
  profile?: Record<string, string>;
}

export function getDemoUsers(): DemoUser[] {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]') as DemoUser[]; }
  catch { return []; }
}

export function registerDemoUser(user: DemoUser): string | null {
  const users = getDemoUsers();
  if (users.some((item) => item.email.toLowerCase() === user.email.toLowerCase())) {
    return 'An account with this email already exists. Please log in.';
  }
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return null;
}

export function loginDemoUser(email: string, password: string): boolean {
  const user = getDemoUsers().find((item) =>
    item.email.toLowerCase() === email.toLowerCase() && item.password === password
  );
  if (!user) return false;
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email: user.email }));
  return true;
}

export function getDemoSession(): { email: string } | null {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); }
  catch { return null; }
}

export function logoutDemoUser(): void {
  localStorage.removeItem(SESSION_KEY);
}
