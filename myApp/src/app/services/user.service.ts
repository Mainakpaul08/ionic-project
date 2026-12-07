import { Injectable } from '@angular/core';

export type UserRole = 'student' | 'job';

export interface AppUser {
  name: string;
  age: number;
  role: UserRole;
}

const USERS_KEY = 'company-reviews-users';
const SESSION_KEY = 'company-reviews-session';

@Injectable({ providedIn: 'root' })
export class UserService {
  signup(user: AppUser): string | null {
    const name = user.name.trim();
    const users = this.readUsers();

    if (users.some((saved) => saved.name.toLowerCase() === name.toLowerCase())) {
      return 'That name is already signed up. Log in instead.';
    }

    users.push({ name, age: user.age, role: user.role });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(SESSION_KEY, name);
    return null;
  }

  login(name: string): AppUser | null {
    const user = this.readUsers().find(
      (saved) => saved.name.toLowerCase() === name.trim().toLowerCase(),
    );
    if (!user) {
      return null;
    }
    localStorage.setItem(SESSION_KEY, user.name);
    return user;
  }

  current(): AppUser | null {
    const name = localStorage.getItem(SESSION_KEY);
    if (!name) {
      return null;
    }
    return this.readUsers().find((user) => user.name === name) ?? null;
  }

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
  }

  private readUsers(): AppUser[] {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) {
      return [];
    }
    try {
      const parsed = JSON.parse(raw) as AppUser[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}
