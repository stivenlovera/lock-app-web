import { Routes } from '@angular/router';
import { NavComponent } from './layouts/admin/nav/nav.component';
import { NoAuthComponent } from './layouts/public/no-auth/no-auth.component';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'login' },
    { path: 'signed-in-redirect', pathMatch: 'full', redirectTo: 'home', },
    {
        path: '',
        /*         canActivate: [],
                canActivateChild: [],
                canDeactivate: [],
                resolve: {
                    initialData: [],
                }, */
        component: NoAuthComponent,
        children: [
            {
                path: 'login',
                loadChildren: () => import('../app/modules/auth/auth.route'),
            },
        ],
    },
    {
        path: '',
        /*         canActivate: [],
                canActivateChild: [],
                canDeactivate: [],
                resolve: {
                    initialData: [],
                }, */
        component: NavComponent,
        children: [
            {
                path: 'dashboard',
                loadChildren: () => import('../app/modules/dashboard/dashboard.route'),
            },
        ],
    },
     {
        path: '',
        /*         canActivate: [],
                canActivateChild: [],
                canDeactivate: [],
                resolve: {
                    initialData: [],
                }, */
        component: NavComponent,
        children: [
            {
                path: 'locker',
                loadChildren: () => import('../app/modules/locker/locker.route'),
            },
        ],
    },
];
