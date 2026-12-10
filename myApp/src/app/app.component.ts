import type { OnDestroy, OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';

import { CapacitorService } from './services/capacitor.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent implements OnInit, OnDestroy {
  private readonly capacitor = inject(CapacitorService);

  ngOnInit(): void {
    void this.capacitor.initialize();
  }

  ngOnDestroy(): void {
    void this.capacitor.destroy();
  }
}
