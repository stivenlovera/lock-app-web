import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '@app/modules/auth/auth.service';
import { map } from 'rxjs';

export const AuthChangeCompanyGuard: CanActivateFn = (route, state) => {
    const _router: Router = inject(Router)
    const _authService = inject(AuthService)

   /*  if (_authService.existToken) {
        return _authService.authUser$.pipe(map(auth => {
            const valid: ILoginPermisos | undefined = auth.empresa.permisos.find(e => e.name.startsWith('change_company'))
            if (valid != undefined) {
                return true;
            } else {
                _router.navigateByUrl('/login');
                return false;
            }
        }));
    } else {
        _router.navigateByUrl('/sign-in');
    } */
    return true
    //_router.navigateByUrl('/sign-in');
};
