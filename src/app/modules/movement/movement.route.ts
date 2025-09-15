
import { Routes } from "@angular/router";
import { ListMovementComponent } from "./pages/list-movement/list-movement.component";
export default [
    {
        path: "",
        pathMatch: "full",
        redirectTo: "movement",
    },
    {
        path: '',
        component: ListMovementComponent,
    },
] as Routes;