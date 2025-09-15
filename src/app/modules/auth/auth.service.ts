import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IResponse } from '@app/shared/response.types';
import { IAuth, ILogin, IUser } from './auth.type';
import { environment } from 'environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  headers: HttpHeaders = new HttpHeaders({
    'Content-Type': 'application/json'
  });

  constructor(private _httpClient: HttpClient) {

  }

  public setToken(token: string) {
    localStorage.setItem('token', token)
  }

  public deleteToken() {
    localStorage.removeItem('token')
  }

  public login({ email, password }: ILogin): Observable<IResponse<IAuth>> {
    const response = this._httpClient
      .post<IResponse<IAuth>>(
        `${environment.apiUrl}/auth`,
        { email, password },
        { headers: this.headers }
      );
    return response;
  }
}
