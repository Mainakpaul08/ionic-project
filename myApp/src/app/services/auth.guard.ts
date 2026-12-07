import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserService } from './user.service';

export const authGuard: CanActivateFn = () => {
  const users = inject(UserService);
  const router = inject(Router);
  return users.current() ? true : router.createUrlTree(['/login']);
};

export const guestGuard: CanActivateFn = () => {
  const users = inject(UserService);
  const router = inject(Router);
  return users.current() ? router.createUrlTree(['/home']) : true;
};
