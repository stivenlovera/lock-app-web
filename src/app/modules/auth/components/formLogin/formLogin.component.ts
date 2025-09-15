import { ChangeDetectionStrategy, Component, effect, input, output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ILogin } from '../../auth.type';

@Component({
  selector: 'form-login',
  standalone: true,
  imports: [
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
  ],
  templateUrl: './formLogin.component.html',
  styleUrl: './formLogin.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormLoginComponent {

  login = input.required<ILogin>()
  onSubmit = output<ILogin>()
  formLogin = new FormGroup({
    email: new FormControl('', [Validators.email, Validators.required]),
    password: new FormControl('', [Validators.required])
  })

  constructor() {
    effect(() => {
      this.formLogin.setValue(this.login())
    })
  }

  handlerSubmit() {
    if (this.formLogin.invalid) {
      this.formLogin.markAsUntouched()
    } else {
      const formLogin = this.formLogin.value as ILogin
      this.onSubmit.emit(formLogin)
    }

  }
}
