import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private credentials: string | null = null;
  private authenticated = false;
  private username = '';

  login(username: string, password: string): void {
    this.authenticated = false;
    this.username = username;
    this.credentials = btoa(username + ':' + password);
  }

  getCredentials(): string | null {
    return this.credentials;
  }

  markAuthenticated(): void {
    this.authenticated = this.credentials !== null;
  }

  isLoggedIn(): boolean {
    return this.authenticated;
  }

  isAdmin(): boolean {
    return this.username === 'admin';
  }

  logout(): void {
    this.credentials = null;
    this.authenticated = false;
    this.username = '';
  }
}
