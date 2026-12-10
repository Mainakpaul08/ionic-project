import { Location } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { App } from '@capacitor/app';
import type { PluginListenerHandle } from '@capacitor/core';
import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Keyboard } from '@capacitor/keyboard';
import { StatusBar, Style } from '@capacitor/status-bar';

@Injectable({ providedIn: 'root' })
export class CapacitorService {
  private readonly router = inject(Router);
  private readonly location = inject(Location);

  private backButtonListener: PluginListenerHandle | null = null;
  private initialized = false;

  get platform(): string {
    return Capacitor.getPlatform();
  }

  get isNative(): boolean {
    return Capacitor.isNativePlatform();
  }

  async initialize(): Promise<void> {
    if (this.initialized || !this.isNative) {
      return;
    }
    this.initialized = true;

    await this.configureStatusBar();
    await this.registerBackButtonHandler();
  }

  async hapticImpact(style: ImpactStyle = ImpactStyle.Light): Promise<void> {
    if (!this.isNative || !Capacitor.isPluginAvailable('Haptics')) {
      return;
    }
    try {
      await Haptics.impact({ style });
    } catch {
      // Ignore haptics errors on unsupported devices
    }
  }

  async hapticNotification(type: NotificationType): Promise<void> {
    if (!this.isNative || !Capacitor.isPluginAvailable('Haptics')) {
      return;
    }
    try {
      await Haptics.notification({ type });
    } catch {
      // Ignore haptics errors on unsupported devices
    }
  }

  async hideKeyboard(): Promise<void> {
    if (!this.isNative || !Capacitor.isPluginAvailable('Keyboard')) {
      return;
    }
    try {
      await Keyboard.hide();
    } catch {
      // Ignore if keyboard is not currently open
    }
  }

  async destroy(): Promise<void> {
    if (this.backButtonListener) {
      await this.backButtonListener.remove();
      this.backButtonListener = null;
      this.initialized = false;
    }
  }

  private async configureStatusBar(): Promise<void> {
    if (!Capacitor.isPluginAvailable('StatusBar')) {
      return;
    }
    try {
      await StatusBar.setStyle({ style: Style.Dark });
      if (this.platform === 'android') {
        await StatusBar.setBackgroundColor({ color: '#3880ff' });
      }
    } catch {
      // Ignore status bar styling errors on unsupported OS versions
    }
  }

  private async registerBackButtonHandler(): Promise<void> {
    if (!Capacitor.isPluginAvailable('App')) {
      return;
    }
    this.backButtonListener = await App.addListener('backButton', ({ canGoBack }) => {
      const currentUrl = this.router.url.split('?')[0];
      const isRootRoute = currentUrl === '/home' || currentUrl === '/login' || currentUrl === '/';

      if (canGoBack && !isRootRoute) {
        this.location.back();
      } else {
        void App.exitApp();
      }
    });
  }
}

export { ImpactStyle, NotificationType };
