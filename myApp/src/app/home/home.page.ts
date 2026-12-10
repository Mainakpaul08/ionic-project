import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonModal,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonTitle,
  IonToast,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  addOutline,
  arrowForwardOutline,
  bookmark,
  bookmarkOutline,
  closeOutline,
  gitCompareOutline,
  locationOutline,
  logOutOutline,
} from 'ionicons/icons';

import { CapacitorService, ImpactStyle, NotificationType } from '../services/capacitor.service';
import type { Company, EmployeeReview } from '../services/company.service';
import { CompanyService } from '../services/company.service';
import type { AppUser } from '../services/user.service';
import { UserService } from '../services/user.service';

export type { Company, EmployeeReview };
type ViewTab = 'all' | 'saved';
type SortOption = 'rating' | 'reviews' | 'name';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    IonButton,
    IonButtons,
    IonCard,
    IonCardContent,
    IonContent,
    IonHeader,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonModal,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
    IonSelect,
    IonSelectOption,
    IonTextarea,
    IonTitle,
    IonToast,
    IonToolbar,
  ],
})
export class HomePage {
  private readonly router = inject(Router);
  private readonly users = inject(UserService);
  private readonly companyService = inject(CompanyService);
  private readonly capacitor = inject(CapacitorService);
  private readonly formBuilder = inject(FormBuilder);

  user: AppUser | null = null;

  readonly searchTerm = signal('');
  readonly activeTab = signal<ViewTab>('all');
  readonly selectedIndustry = signal('all');
  readonly sortBy = signal<SortOption>('rating');
  readonly compareSlugs = signal<string[]>([]);

  isAddModalOpen = false;
  addError = '';
  toastMessage = '';

  readonly addCompanyForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(50)]],
    industry: ['', [Validators.required, Validators.maxLength(40)]],
    headquarters: ['', [Validators.required, Validators.maxLength(60)]],
    size: ['1,000+ employees', [Validators.required, Validators.maxLength(40)]],
    workModel: ['Hybrid' as 'Hybrid' | 'Remote' | 'On-site', Validators.required],
    salaryRange: ['$110k – $200k', [Validators.required, Validators.maxLength(40)]],
    websiteDomain: [''],
    description: ['', [Validators.required, Validators.maxLength(160)]],
    workCulture: ['', [Validators.required, Validators.maxLength(500)]],
  });

  readonly industries = computed(() => {
    const unique = new Set(this.companyService.companies().map((c) => c.industry));
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  });

  readonly savedCount = computed(() => this.companyService.getBookmarkedSlugs(this.user?.name).length);

  readonly filteredCompanies = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    const tab = this.activeTab();
    const industry = this.selectedIndustry();
    const sort = this.sortBy();
    const savedSlugs = this.companyService.getBookmarkedSlugs(this.user?.name);

    const list = this.companyService.companies().filter((company) => {
      if (tab === 'saved' && !savedSlugs.includes(company.slug)) {
        return false;
      }
      if (industry !== 'all' && company.industry !== industry) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        company.name.toLowerCase().includes(query) ||
        company.industry.toLowerCase().includes(query) ||
        company.headquarters.toLowerCase().includes(query) ||
        company.workModel.toLowerCase().includes(query)
      );
    });

    return [...list].sort((a, b) => {
      if (sort === 'reviews') {
        return b.reviews - a.reviews;
      }
      if (sort === 'name') {
        return a.name.localeCompare(b.name);
      }
      return b.rating - a.rating || b.reviews - a.reviews;
    });
  });

  constructor() {
    addIcons({
      addOutline,
      arrowForwardOutline,
      bookmark,
      bookmarkOutline,
      closeOutline,
      gitCompareOutline,
      locationOutline,
      logOutOutline,
    });
    this.user = this.users.current();
  }

  ionViewWillEnter(): void {
    this.user = this.users.current();
  }

  onSearchChange(event: CustomEvent<{ value?: string | null }>): void {
    this.searchTerm.set(event.detail.value ?? '');
  }

  onTabChange(event: CustomEvent<{ value?: string | number }>): void {
    const value = event.detail.value;
    if (value === 'all' || value === 'saved') {
      this.activeTab.set(value);
      void this.capacitor.hapticImpact(ImpactStyle.Light);
    }
  }

  onIndustryChange(event: CustomEvent<{ value?: string }>): void {
    this.selectedIndustry.set(event.detail.value ?? 'all');
  }

  onSortChange(event: CustomEvent<{ value?: SortOption }>): void {
    const value = event.detail.value;
    if (value === 'rating' || value === 'reviews' || value === 'name') {
      this.sortBy.set(value);
    }
  }

  isBookmarked(slug: string): boolean {
    return this.companyService.isBookmarked(this.user?.name, slug);
  }

  toggleBookmark(company: Company, event: Event): void {
    event.stopPropagation();
    const saved = this.companyService.toggleBookmark(this.user?.name, company.slug);
    void this.capacitor.hapticImpact(ImpactStyle.Light);
    this.toastMessage = saved ? `Saved ${company.name}` : `Removed ${company.name} from saved`;
  }

  isSelectedForCompare(slug: string): boolean {
    return this.compareSlugs().includes(slug);
  }

  toggleCompare(company: Company, event: Event): void {
    event.stopPropagation();
    const current = this.compareSlugs();
    if (current.includes(company.slug)) {
      this.compareSlugs.set(current.filter((item) => item !== company.slug));
      void this.capacitor.hapticImpact(ImpactStyle.Light);
      return;
    }
    if (current.length >= 2) {
      this.toastMessage = 'You can compare 2 companies at a time.';
      void this.capacitor.hapticNotification(NotificationType.Warning);
      return;
    }
    this.compareSlugs.set([...current, company.slug]);
    void this.capacitor.hapticImpact(ImpactStyle.Light);
  }

  clearCompare(): void {
    this.compareSlugs.set([]);
  }

  openCompare(): void {
    const [first, second] = this.compareSlugs();
    void this.capacitor.hapticImpact(ImpactStyle.Medium);
    this.router.navigate(['/compare'], {
      queryParams: first && second ? { a: first, b: second } : undefined,
    });
  }

  openAddModal(): void {
    this.addError = '';
    this.isAddModalOpen = true;
  }

  closeAddModal(): void {
    this.isAddModalOpen = false;
    this.addError = '';
  }

  submitNewCompany(): void {
    this.addError = '';
    void this.capacitor.hideKeyboard();

    if (this.addCompanyForm.invalid) {
      this.addCompanyForm.markAllAsTouched();
      this.addError = 'Please complete all required company fields.';
      void this.capacitor.hapticNotification(NotificationType.Warning);
      return;
    }

    const result = this.companyService.addCompany(this.addCompanyForm.getRawValue());
    if (typeof result === 'string') {
      this.addError = result;
      void this.capacitor.hapticNotification(NotificationType.Error);
      return;
    }

    this.addCompanyForm.reset({
      name: '',
      industry: '',
      headquarters: '',
      size: '1,000+ employees',
      workModel: 'Hybrid',
      salaryRange: '$110k – $200k',
      websiteDomain: '',
      description: '',
      workCulture: '',
    });
    this.isAddModalOpen = false;
    this.toastMessage = `Added ${result.name} to the directory`;
    void this.capacitor.hapticNotification(NotificationType.Success);
  }

  logout(): void {
    void this.capacitor.hapticImpact(ImpactStyle.Medium);
    this.users.logout();
    this.router.navigateByUrl('/login');
  }

  openCompany(company: Company): void {
    void this.capacitor.hapticImpact(ImpactStyle.Light);
    this.router.navigate(['/company-details', company.slug], {
      state: { company },
    });
  }
}
