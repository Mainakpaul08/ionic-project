import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowForwardOutline, logOutOutline } from 'ionicons/icons';
import { AppUser, UserService } from '../services/user.service';

export interface EmployeeReview {
  author: string;
  role: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
}

export interface Company {
  name: string;
  industry: string;
  rating: number;
  reviews: number;
  logo: string;
  description: string;
  workCulture: string;
  cultureHighlights: string[];
  employeeReviews: EmployeeReview[];
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    IonButton,
    IonButtons,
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
  private readonly router = inject(Router);
  private readonly users = inject(UserService);

  user: AppUser | null = null;

  constructor() {
    addIcons({ arrowForwardOutline, logOutOutline });
    this.user = this.users.current();
  }

  ionViewWillEnter(): void {
    this.user = this.users.current();
  }

  logout(): void {
    this.users.logout();
    this.router.navigateByUrl('/login');
  }

  companies: Company[] = [
    {
      name: 'Google',
      industry: 'Technology',
      rating: 4.5,
      reviews: 2450,
      logo: 'https://www.google.com/s2/favicons?domain=google.com&sz=128',
      description: 'Great work culture and employee benefits.',
      workCulture:
        'Teams are collaborative and people are encouraged to share ideas early. Managers set clear goals, then give engineers room to decide how to reach them. Perks and flexibility are strong, though some teams move very fast around launches.',
      cultureHighlights: [
        'Open feedback and regular manager check-ins',
        'Flexible hours and hybrid work on many teams',
        'Strong benefits, learning budget, and internal moves',
      ],
      employeeReviews: [
        {
          author: 'Priya S.',
          role: 'Software Engineer',
          rating: 5,
          title: 'Supportive team, real ownership',
          comment:
            'I get to own features end to end. Teammates review code carefully and still make time to help. The pace picks up before big launches, but the team protects focus time.',
          date: 'March 2026',
        },
        {
          author: 'Daniel K.',
          role: 'Data Analyst',
          rating: 4,
          title: 'Great learning, lots of meetings',
          comment:
            'The tools and mentors are excellent. I learned more in six months than I expected. Calendar load can be heavy if you do not decline low-priority meetings.',
          date: 'January 2026',
        },
      ],
    },
    {
      name: 'Microsoft',
      industry: 'Software',
      rating: 4.4,
      reviews: 1850,
      logo: 'https://www.google.com/s2/favicons?domain=microsoft.com&sz=128',
      description: 'Excellent learning and career opportunities.',
      workCulture:
        'The culture is steady and growth-focused. People are expected to collaborate across teams and document decisions. Career paths are clear, and managers usually invest time in coaching. Some groups still feel more formal than others.',
      cultureHighlights: [
        'Clear career levels and promotion guidance',
        'Mentorship and paid learning time',
        'Respectful, documentation-heavy teamwork',
      ],
      employeeReviews: [
        {
          author: 'Aisha R.',
          role: 'Program Manager',
          rating: 5,
          title: 'Managers actually coach',
          comment:
            'My manager helped me plan the next role instead of only tracking tasks. Cross-team work takes patience, but people are respectful and follow through.',
          date: 'February 2026',
        },
        {
          author: 'Leo M.',
          role: 'Software Engineer',
          rating: 4,
          title: 'Stable place to grow',
          comment:
            'Work-life balance is better than my last job. Projects are well planned. Decisions can take longer because several teams need to agree.',
          date: 'November 2025',
        },
      ],
    },
    {
      name: 'Amazon',
      industry: 'E-commerce',
      rating: 3.9,
      reviews: 3200,
      logo: 'https://www.google.com/s2/favicons?domain=amazon.com&sz=128',
      description: 'Fast-paced environment with challenging work.',
      workCulture:
        'Work is fast, metric-driven, and ownership is high. People write short documents and are expected to defend their ideas with data. High performers grow quickly. Hours can stretch during peak seasons, and the pace is not for everyone.',
      cultureHighlights: [
        'High ownership from day one',
        'Decisions backed by written docs and metrics',
        'Intense pace around peak shopping seasons',
      ],
      employeeReviews: [
        {
          author: 'Noah P.',
          role: 'Operations Manager',
          rating: 4,
          title: 'You learn by owning the outcome',
          comment:
            'I was trusted with a live process in my first quarter. The bar is high and feedback is direct. Peak weeks are long, then the team resets.',
          date: 'December 2025',
        },
        {
          author: 'Meera T.',
          role: 'Software Engineer',
          rating: 3,
          title: 'Challenging, but draining',
          comment:
            'The problems are interesting and the impact is obvious. On-call and deadline weeks wore me down. A strong manager makes a big difference here.',
          date: 'August 2025',
        },
      ],
    },
    {
      name: 'Apple',
      industry: 'Electronics',
      rating: 4.6,
      reviews: 1500,
      logo: 'https://www.google.com/s2/favicons?domain=apple.com&sz=128',
      description: 'Innovative environment and premium products.',
      workCulture:
        'Teams care deeply about craft and keep product details private until launch. Work is focused, polished, and often specialized. Collaboration happens inside a small group more than across the whole company. The result is high quality, with less visibility into other projects.',
      cultureHighlights: [
        'High bar for design and product quality',
        'Small, focused teams with clear roles',
        'Secrecy around unreleased work',
      ],
      employeeReviews: [
        {
          author: 'Hannah L.',
          role: 'Product Designer',
          rating: 5,
          title: 'Craft comes first',
          comment:
            'People sweat the details, and that shows in the product. Reviews are thoughtful. You will not see much of what other teams are building until it ships.',
          date: 'April 2026',
        },
        {
          author: 'Omar F.',
          role: 'Hardware Engineer',
          rating: 4,
          title: 'Proud of the work, tight timelines',
          comment:
            'The mission is motivating and the team is skilled. Launch calendars are strict. Asking for help inside the group is normal; sharing outside it is not.',
          date: 'October 2025',
        },
      ],
    }
  ];

  openCompany(company: Company) {
    this.router.navigate(['/company-details'], {
      state: { company }
    });
  }

}