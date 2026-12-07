import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    IonButton,
    IonContent,
    IonHeader,
    IonInput,
    IonItem,
    IonTitle,
    IonToolbar,
  ],
})
export class LoginPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly users = inject(UserService);
  private readonly router = inject(Router);

  error = '';

  form = this.formBuilder.nonNullable.group({
    name: ['', Validators.required],
  });

  submit(): void {
    this.error = '';
    const name = this.form.controls.name.value.trim();
    if (!name) {
      this.form.markAllAsTouched();
      this.error = 'Enter the name you used to sign up.';
      return;
    }

    const user = this.users.login(name);
    if (!user) {
      this.error = 'No profile with that name. Sign up first.';
      return;
    }

    this.router.navigateByUrl('/home');
  }
}
