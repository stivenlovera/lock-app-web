
import { Routes } from "@angular/router";
import { LoginComponent } from "./pages/login/login.component";
export default [
    {
        path: "",
        pathMatch: "full",
        redirectTo: "login",
    },
    {
        path: '',
        component: LoginComponent,
    },
] as Routes;