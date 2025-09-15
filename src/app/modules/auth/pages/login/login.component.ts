import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormLoginComponent } from "../../components/formLogin/formLogin.component";
import { ILogin, inizializeLogin } from '../../auth.type';
import { Router } from '@angular/router';
import { AuthService } from '../../auth.service';
import { lastValueFrom } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    FormLoginComponent
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {

  login = signal<ILogin>(inizializeLogin)

  constructor(
    private _router: Router,
    private _authService: AuthService
  ) {

  }
  async onSubmit(value: ILogin) {
    console.log('send data', value);
    try {
      const user = await lastValueFrom(this._authService.login(value))
      this._authService.setToken(user.data.token)
      this._router.navigate(['/dashboard'])
    } catch (error) {
      console.log('ocurrio un error')
    }
  }
}
