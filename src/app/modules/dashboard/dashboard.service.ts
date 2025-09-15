import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IResponse } from '@app/shared/response.types';
import { Observable } from 'rxjs';
import { environment } from 'environments/environment.development';
import { CardInfoProp } from './dashboard.types';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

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

  public getDashboardInfo(): Observable<IResponse<CardInfoProp>> {
    const response = this._httpClient
      .get<IResponse<CardInfoProp>>(
        `${environment.apiUrl}/dashboard/info`,
        { headers: this.headers }
      );
    return response;
  }
}
