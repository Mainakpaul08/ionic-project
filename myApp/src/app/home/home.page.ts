import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowForwardOutline } from 'ionicons/icons';

export interface Company {
  name: string;
  industry: string;
  rating: number;
  reviews: number;
  logo: string;
  description: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    IonButton,
    IonCard,
    IonCardContent,
    IonContent,
    IonHeader,
    IonIcon,
    IonTitle,
    IonToolbar,
  ],
})
export class HomePage {
  constructor(private router: Router) {
    addIcons({ arrowForwardOutline });
  }

  companies: Company[] = [
    {
      name: 'Google',
      industry: 'Technology',
      rating: 4.5,
      reviews: 2450,
      logo: 'https://www.google.com/s2/favicons?domain=google.com&sz=128',
      description: 'Great work culture and employee benefits.'
    },
    {
      name: 'Microsoft',
      industry: 'Software',
      rating: 4.4,
      reviews: 1850,
      logo: 'https://www.google.com/s2/favicons?domain=microsoft.com&sz=128',
      description: 'Excellent learning and career opportunities.'
    },
    {
      name: 'Amazon',
      industry: 'E-commerce',
      rating: 3.9,
      reviews: 3200,
      logo: 'https://www.google.com/s2/favicons?domain=amazon.com&sz=128',
      description: 'Fast-paced environment with challenging work.'
    },
    {
      name: 'Apple',
      industry: 'Electronics',
      rating: 4.6,
      reviews: 1500,
      logo: 'https://www.google.com/s2/favicons?domain=apple.com&sz=128',
      description: 'Innovative environment and premium products.'
    }
  ];

  openCompany(company: Company) {
    this.router.navigate(['/company-details'], {
      state: { company }
    });
  }

}