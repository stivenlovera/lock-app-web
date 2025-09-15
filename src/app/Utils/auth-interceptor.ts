import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpInterceptorFn, HttpErrorResponse, HttpHandlerFn } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { AuthService } from '@app/modules/auth/auth.service';

@Injectable()
export class SampleInterceptor implements HttpInterceptor {
  constructor(
    private _router: Router,
    private _authService: AuthService
  ) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const authToken = localStorage.getItem('token')
    console.log("Intercepting Requests", authToken)
    let authRequest = request.clone()
    try {
      authRequest = request.clone({
        headers: request.headers.set('Authorization',
          'Bearer ' + authToken)
      });
    } catch (error) {
      this._router.navigate(['/login'])
    }
    return next.handle(authRequest).pipe(
      catchError((error) => {
        if (
          error instanceof HttpErrorResponse &&
          (error.status === 401 || error.status === 403)
        ) {
          //location.reload();
          this._authService.deleteToken()
          this._router.navigate(['/login'])
          return throwError(() => { });
        } else {
          return throwError(() => error);
        }
      })
    );
  }

}
