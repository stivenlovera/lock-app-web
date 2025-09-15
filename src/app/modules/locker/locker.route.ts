import { Routes } from "@angular/router";
import { LockerStatusComponent } from "./pages/locker-status/locker-status.component";

export default [
    {
        path: "",
        pathMatch: "full",
        redirectTo: "dashboard",
    },
    {
        path: ':id',
        component: LockerStatusComponent,
    },
] as Routes;