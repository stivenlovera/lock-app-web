import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ILocker } from './locker.types';
import { IResponse } from '@app/shared/response.types';
import { Observable } from 'rxjs';
import { environment } from 'environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class LockerService {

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

  public getLockerStatus(locker_id: number): Observable<IResponse<ILocker>> {
    const response = this._httpClient
      .post<IResponse<ILocker>>(
        `${environment.apiUrl}/locker/get-status`,
        { locker_id },
        { headers: this.headers }
      );
    return response;
  }
}
