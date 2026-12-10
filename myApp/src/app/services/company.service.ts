import { Injectable, signal } from '@angular/core';

export interface EmployeeReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  title: string;
  comment: string;
  pros?: string;
  cons?: string;
  date: string;
  helpfulCount: number;
}

export interface CategoryRatings {
  workLife: number;
  culture: number;
  careerGrowth: number;
  compensation: number;
}

export interface Company {
  slug: string;
  name: string;
  industry: string;
  headquarters: string;
  size: string;
  workModel: 'Hybrid' | 'Remote' | 'On-site';
  salaryRange: string;
  rating: number;
  reviews: number;
  logo: string;
  description: string;
  workCulture: string;
  cultureHighlights: string[];
  categoryRatings: CategoryRatings;
  employeeReviews: EmployeeReview[];
}

export interface NewReviewInput {
  author: string;
  role: string;
  rating: number;
  title: string;
  comment: string;
  pros?: string;
  cons?: string;
}

export interface NewCompanyInput {
  name: string;
  industry: string;
  headquarters: string;
  size: string;
  workModel: 'Hybrid' | 'Remote' | 'On-site';
  salaryRange: string;
  description: string;
  workCulture: string;
  websiteDomain?: string;
}

const CUSTOM_COMPANIES_KEY = 'company-reviews-custom-companies';
const CUSTOM_REVIEWS_KEY = 'company-reviews-custom-reviews';
const BOOKMARKS_KEY = 'company-reviews-bookmarks';
const HELPFUL_VOTES_KEY = 'company-reviews-helpful-votes';

const SEED_COMPANIES: Company[] = [
  {
    slug: 'google',
    name: 'Google',
    industry: 'Technology',
    headquarters: 'Mountain View, CA',
    size: '180,000+ employees',
    workModel: 'Hybrid',
    salaryRange: '$145k – $310k',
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
    categoryRatings: {
      workLife: 4.4,
      culture: 4.5,
      careerGrowth: 4.3,
      compensation: 4.7,
    },
    employeeReviews: [
      {
        id: 'google-1',
        author: 'Priya S.',
        role: 'Software Engineer',
        rating: 5,
        title: 'Supportive team, real ownership',
        comment:
          'I get to own features end to end. Teammates review code carefully and still make time to help. The pace picks up before big launches, but the team protects focus time.',
        pros: 'Smart peers, strong tooling, great benefits',
        cons: 'Launch crunches can get intense',
        date: 'March 2026',
        helpfulCount: 18,
      },
      {
        id: 'google-2',
        author: 'Daniel K.',
        role: 'Data Analyst',
        rating: 4,
        title: 'Great learning, lots of meetings',
        comment:
          'The tools and mentors are excellent. I learned more in six months than I expected. Calendar load can be heavy if you do not decline low-priority meetings.',
        pros: 'Internal mobility and mentorship',
        cons: 'Meeting-heavy weeks across time zones',
        date: 'January 2026',
        helpfulCount: 9,
      },
    ],
  },
  {
    slug: 'microsoft',
    name: 'Microsoft',
    industry: 'Software',
    headquarters: 'Redmond, WA',
    size: '220,000+ employees',
    workModel: 'Hybrid',
    salaryRange: '$135k – $275k',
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
    categoryRatings: {
      workLife: 4.5,
      culture: 4.4,
      careerGrowth: 4.4,
      compensation: 4.3,
    },
    employeeReviews: [
      {
        id: 'microsoft-1',
        author: 'Aisha R.',
        role: 'Program Manager',
        rating: 5,
        title: 'Managers actually coach',
        comment:
          'My manager helped me plan the next role instead of only tracking tasks. Cross-team work takes patience, but people are respectful and follow through.',
        pros: 'Supportive leadership, predictable hours',
        cons: 'Cross-org alignment takes time',
        date: 'February 2026',
        helpfulCount: 14,
      },
      {
        id: 'microsoft-2',
        author: 'Leo M.',
        role: 'Software Engineer',
        rating: 4,
        title: 'Stable place to grow',
        comment:
          'Work-life balance is better than my last job. Projects are well planned. Decisions can take longer because several teams need to agree.',
        pros: 'Work-life balance, clear career ladder',
        cons: 'Slower consensus on large initiatives',
        date: 'November 2025',
        helpfulCount: 7,
      },
    ],
  },
  {
    slug: 'amazon',
    name: 'Amazon',
    industry: 'E-commerce',
    headquarters: 'Seattle, WA',
    size: '1,500,000+ employees',
    workModel: 'On-site',
    salaryRange: '$140k – $290k',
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
    categoryRatings: {
      workLife: 3.3,
      culture: 3.8,
      careerGrowth: 4.4,
      compensation: 4.3,
    },
    employeeReviews: [
      {
        id: 'amazon-1',
        author: 'Noah P.',
        role: 'Operations Manager',
        rating: 4,
        title: 'You learn by owning the outcome',
        comment:
          'I was trusted with a live process in my first quarter. The bar is high and feedback is direct. Peak weeks are long, then the team resets.',
        pros: 'Fast growth, massive scale, real responsibility',
        cons: 'Long hours during peak retail windows',
        date: 'December 2025',
        helpfulCount: 21,
      },
      {
        id: 'amazon-2',
        author: 'Meera T.',
        role: 'Software Engineer',
        rating: 3,
        title: 'Challenging, but draining',
        comment:
          'The problems are interesting and the impact is obvious. On-call and deadline weeks wore me down. A strong manager makes a big difference here.',
        pros: 'Interesting distributed systems problems',
        cons: 'Heavy on-call rotation on some services',
        date: 'August 2025',
        helpfulCount: 16,
      },
    ],
  },
  {
    slug: 'apple',
    name: 'Apple',
    industry: 'Electronics',
    headquarters: 'Cupertino, CA',
    size: '160,000+ employees',
    workModel: 'Hybrid',
    salaryRange: '$150k – $305k',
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
    categoryRatings: {
      workLife: 4.1,
      culture: 4.5,
      careerGrowth: 4.3,
      compensation: 4.7,
    },
    employeeReviews: [
      {
        id: 'apple-1',
        author: 'Hannah L.',
        role: 'Product Designer',
        rating: 5,
        title: 'Craft comes first',
        comment:
          'People sweat the details, and that shows in the product. Reviews are thoughtful. You will not see much of what other teams are building until it ships.',
        pros: 'Obsession with quality, talented teammates',
        cons: 'Siloed information between groups',
        date: 'April 2026',
        helpfulCount: 15,
      },
      {
        id: 'apple-2',
        author: 'Omar F.',
        role: 'Hardware Engineer',
        rating: 4,
        title: 'Proud of the work, tight timelines',
        comment:
          'The mission is motivating and the team is skilled. Launch calendars are strict. Asking for help inside the group is normal; sharing outside it is not.',
        pros: 'Shipping iconic hardware at global scale',
        cons: 'Rigid launch deadlines',
        date: 'October 2025',
        helpfulCount: 11,
      },
    ],
  },
  {
    slug: 'stripe',
    name: 'Stripe',
    industry: 'Fintech',
    headquarters: 'San Francisco, CA',
    size: '8,500+ employees',
    workModel: 'Remote',
    salaryRange: '$155k – $315k',
    rating: 4.3,
    reviews: 940,
    logo: 'https://www.google.com/s2/favicons?domain=stripe.com&sz=128',
    description: 'High-craft engineering culture powering internet commerce.',
    workCulture:
      'Writing is central to how decisions get made. Engineers are deeply customer-focused and expected to ship reliable financial infrastructure with crisp documentation and clean APIs.',
    cultureHighlights: [
      'Remote-friendly collaboration with strong written culture',
      'Direct customer empathy and API craftsmanship',
      'High autonomy paired with rigorous code review',
    ],
    categoryRatings: {
      workLife: 4.0,
      culture: 4.4,
      careerGrowth: 4.5,
      compensation: 4.6,
    },
    employeeReviews: [
      {
        id: 'stripe-1',
        author: 'Elena V.',
        role: 'Backend Engineer',
        rating: 5,
        title: 'Best documentation I have ever seen',
        comment:
          'Onboarding was smooth because every system has a clear design doc. Teammates give direct, kind feedback and care deeply about reliability.',
        pros: 'Remote flexibility, crisp docs, strong comp',
        cons: 'High expectations during incident reviews',
        date: 'May 2026',
        helpfulCount: 12,
      },
    ],
  },
  {
    slug: 'spotify',
    name: 'Spotify',
    industry: 'Media & Audio',
    headquarters: 'Stockholm, Sweden',
    size: '9,000+ employees',
    workModel: 'Remote',
    salaryRange: '$125k – $240k',
    rating: 4.5,
    reviews: 1120,
    logo: 'https://www.google.com/s2/favicons?domain=spotify.com&sz=128',
    description: 'Creative, autonomous squads with work-from-anywhere flexibility.',
    workCulture:
      'Teams operate with high trust and genuine respect for personal time. People care passionately about music, podcasts, and experimentation, with generous parental leave and flexible location policies.',
    cultureHighlights: [
      'Work-from-anywhere flexibility across regions',
      'Inclusive, low-ego team environment',
      'Strong focus on experimentation and user joy',
    ],
    categoryRatings: {
      workLife: 4.8,
      culture: 4.6,
      careerGrowth: 4.1,
      compensation: 4.2,
    },
    employeeReviews: [
      {
        id: 'spotify-1',
        author: 'Marcus B.',
        role: 'Product Manager',
        rating: 5,
        title: 'Healthy pace and creative teammates',
        comment:
          'People respect evenings and vacation time. Squads have freedom to test ideas quickly and learn from listener data.',
        pros: 'Outstanding work-life balance, remote policy',
        cons: 'Org priorities can shift annually',
        date: 'April 2026',
        helpfulCount: 19,
      },
    ],
  },
  {
    slug: 'nvidia',
    name: 'NVIDIA',
    industry: 'Semiconductors',
    headquarters: 'Santa Clara, CA',
    size: '32,000+ employees',
    workModel: 'Hybrid',
    salaryRange: '$160k – $340k',
    rating: 4.7,
    reviews: 1380,
    logo: 'https://www.google.com/s2/favicons?domain=nvidia.com&sz=128',
    description: 'Flat engineering hierarchy tackling frontier AI and graphics computing.',
    workCulture:
      'Decision-making is remarkably flat and technical. Teams move quickly without heavy bureaucracy, and engineers work directly on breakthroughs across GPUs, robotics, and accelerated computing.',
    cultureHighlights: [
      'Flat structure with direct access to technical leaders',
      'Cutting-edge AI and systems engineering projects',
      'Industry-leading equity and long-term retention',
    ],
    categoryRatings: {
      workLife: 4.2,
      culture: 4.7,
      careerGrowth: 4.6,
      compensation: 4.9,
    },
    employeeReviews: [
      {
        id: 'nvidia-1',
        author: 'Kenji T.',
        role: 'Systems Architect',
        rating: 5,
        title: 'Minimal politics, maximum engineering depth',
        comment:
          'If you bring strong data and prototypes, leadership listens immediately regardless of title. The pace is brisk, and the technical talent is unreal.',
        pros: 'Flat hierarchy, top compensation, impactful work',
        cons: 'Fast-changing roadmaps require adaptability',
        date: 'June 2026',
        helpfulCount: 24,
      },
    ],
  },
  {
    slug: 'netflix',
    name: 'Netflix',
    industry: 'Entertainment',
    headquarters: 'Los Gatos, CA',
    size: '14,000+ employees',
    workModel: 'Hybrid',
    salaryRange: '$185k – $420k',
    rating: 4.2,
    reviews: 890,
    logo: 'https://www.google.com/s2/favicons?domain=netflix.com&sz=128',
    description: 'High-autonomy, high-candor teams with top-of-market cash compensation.',
    workCulture:
      'Freedom and responsibility define day-to-day work. Context is shared openly instead of using rigid approval chains, and candid feedback is expected in every direction.',
    cultureHighlights: [
      'Top-of-market salary with flexible equity mix',
      'Radical candor and minimal process overhead',
      'High bar for individual impact and judgment',
    ],
    categoryRatings: {
      workLife: 4.0,
      culture: 4.1,
      careerGrowth: 4.2,
      compensation: 4.9,
    },
    employeeReviews: [
      {
        id: 'netflix-1',
        author: 'Sofia G.',
        role: 'Senior UI Engineer',
        rating: 4,
        title: 'Zero micromanagement, very direct feedback',
        comment:
          'You are treated like an adult from day one and trusted to make calls. Candid feedback takes getting used to, but it prevents politics.',
        pros: 'Unmatched cash comp, huge autonomy',
        cons: 'Performance bar can feel stressful',
        date: 'March 2026',
        helpfulCount: 13,
      },
    ],
  },
];

@Injectable({ providedIn: 'root' })
export class CompanyService {
  private readonly companiesSignal = signal<Company[]>(this.loadCompanies());
  private readonly bookmarksSignal = signal<Record<string, string[]>>(this.readJson(BOOKMARKS_KEY, {}));
  private readonly helpfulVotesSignal = signal<Record<string, boolean>>(this.readJson(HELPFUL_VOTES_KEY, {}));

  readonly companies = this.companiesSignal.asReadonly();

  getAll(): Company[] {
    return this.companiesSignal();
  }

  getBySlug(slug: string): Company | undefined {
    return this.companiesSignal().find((company) => company.slug === slug);
  }

  getByName(name: string): Company | undefined {
    const target = name.trim().toLowerCase();
    return this.companiesSignal().find((company) => company.name.toLowerCase() === target);
  }

  getIndustries(): string[] {
    const unique = new Set(this.companiesSignal().map((c) => c.industry));
    return Array.from(unique).sort((a, b) => a.localeCompare(b));
  }

  isBookmarked(userName: string | null | undefined, slug: string): boolean {
    if (!userName) {
      return false;
    }
    const list = this.bookmarksSignal()[userName.toLowerCase()] ?? [];
    return list.includes(slug);
  }

  getBookmarkedSlugs(userName: string | null | undefined): string[] {
    if (!userName) {
      return [];
    }
    return this.bookmarksSignal()[userName.toLowerCase()] ?? [];
  }

  toggleBookmark(userName: string | null | undefined, slug: string): boolean {
    if (!userName) {
      return false;
    }
    const key = userName.toLowerCase();
    const currentMap = this.bookmarksSignal();
    const existing = currentMap[key] ?? [];
    const nextIsSaved = !existing.includes(slug);
    const updatedList = nextIsSaved ? [...existing, slug] : existing.filter((item) => item !== slug);

    const nextMap = { ...currentMap, [key]: updatedList };
    this.bookmarksSignal.set(nextMap);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(nextMap));
    return nextIsSaved;
  }

  hasVotedHelpful(reviewId: string): boolean {
    return Boolean(this.helpfulVotesSignal()[reviewId]);
  }

  toggleHelpful(companySlug: string, reviewId: string): boolean {
    const votes = this.helpfulVotesSignal();
    const nextVoted = !votes[reviewId];
    const nextVotes = { ...votes, [reviewId]: nextVoted };
    this.helpfulVotesSignal.set(nextVotes);
    localStorage.setItem(HELPFUL_VOTES_KEY, JSON.stringify(nextVotes));

    const updated = this.companiesSignal().map((company) => {
      if (company.slug !== companySlug) {
        return company;
      }
      return {
        ...company,
        employeeReviews: company.employeeReviews.map((review) =>
          review.id === reviewId
            ? { ...review, helpfulCount: Math.max(0, review.helpfulCount + (nextVoted ? 1 : -1)) }
            : review,
        ),
      };
    });
    this.companiesSignal.set(updated);
    return nextVoted;
  }

  addReview(companySlug: string, input: NewReviewInput): EmployeeReview | null {
    const company = this.getBySlug(companySlug);
    if (!company) {
      return null;
    }

    const now = new Date();
    const monthYear = now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const newReview: EmployeeReview = {
      id: `${companySlug}-${Date.now()}`,
      author: input.author.trim(),
      role: input.role.trim(),
      rating: input.rating,
      title: input.title.trim(),
      comment: input.comment.trim(),
      pros: input.pros?.trim() || undefined,
      cons: input.cons?.trim() || undefined,
      date: monthYear,
      helpfulCount: 0,
    };

    const storedReviews = this.readJson<Record<string, EmployeeReview[]>>(CUSTOM_REVIEWS_KEY, {});
    const companyStored = storedReviews[companySlug] ?? [];
    storedReviews[companySlug] = [newReview, ...companyStored];
    localStorage.setItem(CUSTOM_REVIEWS_KEY, JSON.stringify(storedReviews));

    this.companiesSignal.set(this.loadCompanies());
    return newReview;
  }

  addCompany(input: NewCompanyInput): Company | string {
    const name = input.name.trim();
    const slug = this.toSlug(name);
    if (!slug) {
      return 'Enter a valid company name.';
    }
    if (this.getBySlug(slug) || this.getByName(name)) {
      return 'That company is already in the directory.';
    }

    const domain = (input.websiteDomain?.trim() || `${slug}.com`).replace(/^https?:\/\//, '').split('/')[0];
    const newCompany: Company = {
      slug,
      name,
      industry: input.industry.trim(),
      headquarters: input.headquarters.trim(),
      size: input.size.trim(),
      workModel: input.workModel,
      salaryRange: input.salaryRange.trim(),
      rating: 4.0,
      reviews: 0,
      logo: `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`,
      description: input.description.trim(),
      workCulture: input.workCulture.trim(),
      cultureHighlights: [`${input.workModel} work model`, `Based in ${input.headquarters.trim()}`, input.size.trim()],
      categoryRatings: {
        workLife: 4.0,
        culture: 4.0,
        careerGrowth: 4.0,
        compensation: 4.0,
      },
      employeeReviews: [],
    };

    const customCompanies = this.readJson<Company[]>(CUSTOM_COMPANIES_KEY, []);
    localStorage.setItem(CUSTOM_COMPANIES_KEY, JSON.stringify([newCompany, ...customCompanies]));
    this.companiesSignal.set(this.loadCompanies());
    return newCompany;
  }

  private loadCompanies(): Company[] {
    const customCompanies = this.readJson<Company[]>(CUSTOM_COMPANIES_KEY, []);
    const customReviews = this.readJson<Record<string, EmployeeReview[]>>(CUSTOM_REVIEWS_KEY, {});
    const helpfulVotes = this.readJson<Record<string, boolean>>(HELPFUL_VOTES_KEY, {});

    return [...customCompanies, ...SEED_COMPANIES].map((base) => {
      const added = customReviews[base.slug] ?? [];
      const mergedReviews = [...added, ...base.employeeReviews].map((review) => ({
        ...review,
        helpfulCount: review.helpfulCount + (helpfulVotes[review.id] ? 1 : 0),
      }));

      if (added.length === 0) {
        return {
          ...base,
          employeeReviews: mergedReviews,
        };
      }

      const addedSum = added.reduce((sum, r) => sum + r.rating, 0);
      const totalReviews = base.reviews + added.length;
      const weightedAverage =
        totalReviews > 0 ? Number(((base.rating * base.reviews + addedSum) / totalReviews).toFixed(1)) : base.rating;

      return {
        ...base,
        rating: weightedAverage,
        reviews: totalReviews,
        employeeReviews: mergedReviews,
      };
    });
  }

  private toSlug(value: string): string {
    return value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  private readJson<T>(key: string, fallback: T): T {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }
}
