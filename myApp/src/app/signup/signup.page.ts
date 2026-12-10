import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { CapacitorService, NotificationType } from '../services/capacitor.service';
import type { UserRole } from '../services/user.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    IonButton,
    IonContent,
    IonHeader,
    IonInput,
    IonItem,
    IonLabel,
    IonSegment,
    IonSegmentButton,
    IonTitle,
    IonToolbar,
  ],
})
export class SignupPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly users = inject(UserService);
  private readonly router = inject(Router);
  private readonly capacitor = inject(CapacitorService);

  error = '';

  form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(40)]],
    age: [null as number | null, [Validators.required, Validators.min(1), Validators.max(120)]],
    role: ['student' as UserRole, Validators.required],
  });

  submit(): void {
    this.error = '';
    void this.capacitor.hideKeyboard();

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error = 'Enter your name, age, and whether you are a student or have a job.';
      void this.capacitor.hapticNotification(NotificationType.Warning);
      return;
    }

    const { name, age, role } = this.form.getRawValue();
    const message = this.users.signup({ name, age: Number(age), role });
    if (message) {
      this.error = message;
      void this.capacitor.hapticNotification(NotificationType.Error);
      return;
    }

    void this.capacitor.hapticNotification(NotificationType.Success);
    this.router.navigateByUrl('/home');
  }
}
