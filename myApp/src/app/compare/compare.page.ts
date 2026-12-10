import type { OnInit } from '@angular/core';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { swapHorizontalOutline } from 'ionicons/icons';

import { CapacitorService, ImpactStyle } from '../services/capacitor.service';
import type { Company } from '../services/company.service';
import { CompanyService } from '../services/company.service';

interface MetricRow {
  label: string;
  left: number;
  right: number;
  suffix?: string;
}

@Component({
  selector: 'app-compare',
  templateUrl: './compare.page.html',
  styleUrls: ['./compare.page.scss'],
  standalone: true,
  imports: [
    IonBackButton,
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonContent,
    IonHeader,
    IonIcon,
    IonSelect,
    IonSelectOption,
    IonTitle,
    IonToolbar,
  ],
})
export class ComparePage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly companyService = inject(CompanyService);
  private readonly capacitor = inject(CapacitorService);

  readonly allCompanies = this.companyService.companies;
  readonly leftSlug = signal('');
  readonly rightSlug = signal('');

  readonly leftCompany = computed<Company | undefined>(() => this.companyService.getBySlug(this.leftSlug()));
  readonly rightCompany = computed<Company | undefined>(() => this.companyService.getBySlug(this.rightSlug()));

  readonly metrics = computed<MetricRow[]>(() => {
    const left = this.leftCompany();
    const right = this.rightCompany();
    if (!left || !right) {
      return [];
    }
    return [
      { label: 'Overall Rating', left: left.rating, right: right.rating, suffix: ' / 5' },
      { label: 'Work-Life Balance', left: left.categoryRatings.workLife, right: right.categoryRatings.workLife },
      { label: 'Culture & Values', left: left.categoryRatings.culture, right: right.categoryRatings.culture },
      { label: 'Career Growth', left: left.categoryRatings.careerGrowth, right: right.categoryRatings.careerGrowth },
      {
        label: 'Compensation',
        left: left.categoryRatings.compensation,
        right: right.categoryRatings.compensation,
      },
      { label: 'Total Reviews', left: left.reviews, right: right.reviews },
    ];
  });

  constructor() {
    addIcons({ swapHorizontalOutline });
  }

  ngOnInit(): void {
    const companies = this.allCompanies();
    const queryA = this.route.snapshot.queryParamMap.get('a');
    const queryB = this.route.snapshot.queryParamMap.get('b');

    const defaultLeft = queryA && this.companyService.getBySlug(queryA) ? queryA : (companies[0]?.slug ?? '');
    const defaultRight =
      queryB && this.companyService.getBySlug(queryB)
        ? queryB
        : (companies.find((c) => c.slug !== defaultLeft)?.slug ?? '');

    this.leftSlug.set(defaultLeft);
    this.rightSlug.set(defaultRight);
  }

  onLeftChange(event: CustomEvent<{ value?: string }>): void {
    if (event.detail.value) {
      this.leftSlug.set(event.detail.value);
    }
  }

  onRightChange(event: CustomEvent<{ value?: string }>): void {
    if (event.detail.value) {
      this.rightSlug.set(event.detail.value);
    }
  }

  swapCompanies(): void {
    const left = this.leftSlug();
    const right = this.rightSlug();
    this.leftSlug.set(right);
    this.rightSlug.set(left);
    void this.capacitor.hapticImpact(ImpactStyle.Light);
  }

  openProfile(company: Company): void {
    void this.capacitor.hapticImpact(ImpactStyle.Light);
    this.router.navigate(['/company-details', company.slug], {
      state: { company },
    });
  }
}
