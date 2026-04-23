import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { jwtDecode } from 'jwt-decode';
import { environment } from '../../../environments/environment';
import { JwtPayload } from '../../shared/models/jwt-payload';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private API = `${environment.apiUrl}/auth`;

  constructor(private http: HttpClient) { }

  /**
   * Login al backend
   */
  login(credentials: { username: string; password: string }): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${this.API}/login`, credentials)
      .pipe(
        tap(res => localStorage.setItem('token', res.token))
      );
  }

  /**
   * Guarda el token en el navegador
   */
  private saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  /**
   * Obtiene el token
   */
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  /**
   * Decodifica el JWT
   */
  decodeToken(): JwtPayload | null {
    const token = this.getToken();
    if (!token) return null;
    return jwtDecode<JwtPayload>(token);
  }

  /**
   * Obtiene roles del usuario
   */
  getRoles(): string[] {
    return this.decodeToken()?.roles || [];
  }

  /**
   * Verifica si es admin
   */
  isAdmin(): boolean {
    return this.getRoles().includes('ROLE_ADMIN');
  }

  /**
   * Verifica si está logueado
   */
  isLogged(): boolean {
    const payload = this.decodeToken();

    if (!payload) return false;

    const now = Date.now();
    const exp = payload.exp * 1000;

    return exp > now;
  }
  isTokenValid(): boolean {
    return this.isLogged() && !!this.getToken();
  }

  /**
   * Logout
   */
  logout() {
    localStorage.removeItem('token');
  }
}