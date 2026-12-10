import type { OnInit } from '@angular/core';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonProgressBar,
  IonSegment,
  IonSegmentButton,
  IonTextarea,
  IonTitle,
  IonToast,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  bookmark,
  bookmarkOutline,
  briefcaseOutline,
  cashOutline,
  createOutline,
  locationOutline,
  peopleOutline,
  shareSocialOutline,
  star,
  starOutline,
  thumbsUp,
  thumbsUpOutline,
} from 'ionicons/icons';

import { CapacitorService, ImpactStyle, NotificationType } from '../services/capacitor.service';
import type { Company, EmployeeReview } from '../services/company.service';
import { CompanyService } from '../services/company.service';
import { UserService } from '../services/user.service';

type ReviewFilter = 'all' | '5' | '4' | '3-or-less';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    IonBackButton,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonProgressBar,
    IonSegment,
    IonSegmentButton,
    IonTextarea,
    IonTitle,
    IonToast,
    IonToolbar,
  ],
})
export class ProfilePage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly companyService = inject(CompanyService);
  private readonly userService = inject(UserService);
  private readonly capacitor = inject(CapacitorService);
  private readonly formBuilder = inject(FormBuilder);

  private readonly companySlug = signal<string | null>(null);
  private readonly fallbackCompany = signal<Company | undefined>(undefined);

  readonly reviewFilter = signal<ReviewFilter>('all');
  readonly selectedRating = signal(5);
  readonly stars = [1, 2, 3, 4, 5];

  showReviewForm = false;
  reviewError = '';
  toastMessage = '';

  readonly reviewForm = this.formBuilder.nonNullable.group({
    role: ['', [Validators.required, Validators.maxLength(50)]],
    title: ['', [Validators.required, Validators.maxLength(80)]],
    pros: ['', Validators.maxLength(160)],
    cons: ['', Validators.maxLength(160)],
    comment: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(600)]],
  });

  readonly company = computed<Company | undefined>(() => {
    const slug = this.companySlug();
    if (slug) {
      return this.companyService.getBySlug(slug) ?? this.fallbackCompany();
    }
    return this.fallbackCompany();
  });

  readonly filteredReviews = computed<EmployeeReview[]>(() => {
    const current = this.company();
    if (!current) {
      return [];
    }
    const filter = this.reviewFilter();
    return current.employeeReviews.filter((review) => {
      if (filter === '5') {
        return review.rating === 5;
      }
      if (filter === '4') {
        return review.rating === 4;
      }
      if (filter === '3-or-less') {
        return review.rating <= 3;
      }
      return true;
    });
  });

  constructor() {
    addIcons({
      bookmark,
      bookmarkOutline,
      briefcaseOutline,
      cashOutline,
      createOutline,
      locationOutline,
      peopleOutline,
      shareSocialOutline,
      star,
      starOutline,
      thumbsUp,
      thumbsUpOutline,
    });
  }

  ngOnInit(): void {
    const slugParam = this.route.snapshot.paramMap.get('slug');
    if (slugParam) {
      this.companySlug.set(slugParam);
    }

    const state = history.state as { company?: Company } | undefined;
    if (state?.company?.name) {
      this.fallbackCompany.set(state.company);
      if (!slugParam && state.company.slug) {
        this.companySlug.set(state.company.slug);
      } else if (!slugParam) {
        const matched = this.companyService.getByName(state.company.name);
        if (matched) {
          this.companySlug.set(matched.slug);
        }
      }
    }

    const currentUser = this.userService.current();
    if (currentUser && !this.reviewForm.controls.role.value) {
      this.reviewForm.controls.role.setValue(currentUser.role === 'student' ? 'Intern / Student' : 'Employee');
    }
  }

  isBookmarked(): boolean {
    const current = this.company();
    const user = this.userService.current();
    return current ? this.companyService.isBookmarked(user?.name, current.slug) : false;
  }

  toggleBookmark(): void {
    const current = this.company();
    const user = this.userService.current();
    if (!current || !user) {
      return;
    }
    const saved = this.companyService.toggleBookmark(user.name, current.slug);
    void this.capacitor.hapticImpact(ImpactStyle.Light);
    this.toastMessage = saved ? `Saved ${current.name}` : `Removed ${current.name} from saved`;
  }

  async shareCompany(): Promise<void> {
    const current = this.company();
    if (!current) {
      return;
    }
    void this.capacitor.hapticImpact(ImpactStyle.Light);
    const shareText = `${current.name} (${current.rating}/5 across ${current.reviews} reviews) — ${current.description}`;

    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title: `${current.name} Reviews`, text: shareText });
        return;
      }
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(shareText);
        this.toastMessage = 'Company summary copied to clipboard';
        return;
      }
      this.toastMessage = 'Sharing is not supported on this device';
    } catch {
      // Ignore user-cancelled native share dialog
    }
  }

  toggleReviewForm(): void {
    this.showReviewForm = !this.showReviewForm;
    this.reviewError = '';
    void this.capacitor.hapticImpact(ImpactStyle.Light);
  }

  setRating(value: number): void {
    this.selectedRating.set(value);
    void this.capacitor.hapticImpact(ImpactStyle.Light);
  }

  onFilterChange(event: CustomEvent<{ value?: string | number }>): void {
    const value = event.detail.value;
    if (value === 'all' || value === '5' || value === '4' || value === '3-or-less') {
      this.reviewFilter.set(value);
    }
  }

  submitReview(): void {
    const current = this.company();
    if (!current) {
      return;
    }
    this.reviewError = '';
    void this.capacitor.hideKeyboard();

    if (this.reviewForm.invalid) {
      this.reviewForm.markAllAsTouched();
      this.reviewError = 'Please enter your role, a headline, and a review of at least 10 characters.';
      void this.capacitor.hapticNotification(NotificationType.Warning);
      return;
    }

    const user = this.userService.current();
    const { role, title, pros, cons, comment } = this.reviewForm.getRawValue();
    this.companyService.addReview(current.slug, {
      author: user?.name ?? 'Anonymous',
      role,
      rating: this.selectedRating(),
      title,
      pros,
      cons,
      comment,
    });

    this.reviewForm.reset({
      role: user?.role === 'student' ? 'Intern / Student' : 'Employee',
      title: '',
      pros: '',
      cons: '',
      comment: '',
    });
    this.selectedRating.set(5);
    this.showReviewForm = false;
    this.reviewFilter.set('all');
    this.toastMessage = 'Your review has been published';
    void this.capacitor.hapticNotification(NotificationType.Success);
  }

  hasVotedHelpful(reviewId: string): boolean {
    return this.companyService.hasVotedHelpful(reviewId);
  }

  toggleHelpful(reviewId: string): void {
    const current = this.company();
    if (!current) {
      return;
    }
    this.companyService.toggleHelpful(current.slug, reviewId);
    void this.capacitor.hapticImpact(ImpactStyle.Light);
  }
}
