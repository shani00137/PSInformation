import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private token: string | null = null;

  constructor() {}

  saveToken(token: string, expiresIn: number) {
    this.token = token;
    localStorage.setItem('token', token);
localStorage.setItem('tokenExpiry', (Date.now() + 5 * 60 * 1000).toString()); // 5 minutes from now

  }

  saveUserId(userId: string) {
    localStorage.setItem('userId', userId);
  }

  setRole(role: string) {
    localStorage.setItem('role', role);
  }

  get role(): string | null {
    return localStorage.getItem('role');
  }

  get isLoggedIn(): boolean {
    const token = localStorage.getItem('token');
    const expiryDate = localStorage.getItem('tokenExpiry');
  
    console.log('Token:', token);
    console.log('Expiry Date:', expiryDate);
  
    if (token && expiryDate) {
      const currentTime = new Date().getTime();
      console.log('Current Time:', currentTime);
      console.log('Is Token Expired:', currentTime >= +expiryDate);
      return true;
    }
  
    return false;
  }
  

  getToken(): string | null {
    if (this.isLoggedIn) {
      this.token = localStorage.getItem('token');
      return this.token;
    }
    
    this.logout(); // Token expired, log out the user
    return null;
  }

  get userId(): string | null {
    return localStorage.getItem('userId');
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('tokenExpiry');
    this.token = null;
  }
}