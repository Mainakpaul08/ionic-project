import { Component, OnInit } from '@angular/core';
import {
  IonBackButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { Company } from '../home/home.page';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  imports: [IonBackButton, IonButtons, IonContent, IonHeader, IonTitle, IonToolbar],
})
export class ProfilePage implements OnInit {
  company?: Company;

  ngOnInit() {
    const state = history.state as { company?: Company };
    if (state.company?.name) {
      this.company = state.company;
    }
  }
}
