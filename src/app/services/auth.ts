import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  baseUrl = 'http://localhost:8080'; // Adjust as needed
  private storageKey = 'authUser';
  private currentUserSubject = new BehaviorSubject<any>(this.getStoredUser());
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  // call your backend login endpoint (adjust URL as needed)
  login(formData:FormData): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/api/auth/login`, formData).pipe(
      tap((res) => {
        // store whole response (token, user, etc.) for global use
        localStorage.setItem(this.storageKey, JSON.stringify(res));
        this.currentUserSubject.next(res);
      })
    );
  }

  register(payload: FormData | Record<string, any>) {
    console.log(payload);
      return this.http.post(`${this.baseUrl}/api/auth/register`, payload);    
  }


  logout() {
    localStorage.removeItem(this.storageKey);
    this.currentUserSubject.next(null);
  }

  getStoredUser() {
    const raw = localStorage.getItem(this.storageKey);
    return raw ? JSON.parse(raw) : null;
  }

  getCurrentUser() {
    return this.currentUserSubject.value;
  }

  updateUser(
    userId: string,
    newUsername?: string,
    oldPassword?: string,
    newPassword?: string,
    profilePic?: File
  ): Observable<any> {
    const formData = new FormData();
    formData.append('userId', userId);
    if (newUsername) formData.append('newUsername', newUsername);
    if (oldPassword) formData.append('oldPassword', oldPassword);
    if (newPassword) formData.append('newPassword', newPassword);
    if (profilePic) formData.append('profilePic', profilePic);

    return this.http.put(`${this.baseUrl}/api/auth/update-user`, formData);
  }
}
