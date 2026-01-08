// API Response types
export interface ApiResponse<T> {
  data: T;
  meta: {
    timestamp: string;
    pagination?: Pagination;
    count?: number;
  };
  status: 'success' | 'error';
  message?: string;
}

export interface Pagination {
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
  hasNext: boolean;
  hasPrevious: boolean;
}

export interface PaginationParams {
  page?: number;
  size?: number;
  sort?: string;
  [key: string]: string | number | undefined;
}

// Theme types
export interface ThemeColors {
  background: string;
  foreground: string;
  card: string;
  cardBorder: string;
  muted: string;
  mutedForeground: string;
  border: string;
  input: string;
  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;
}

// Auth types
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  profileImageUrl?: string;
  roles: string[];
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
  deviceInfo?: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

// Course types
export interface Course {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  thumbnailUrl?: string;
  previewVideoUrl?: string;
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  pricingType: 'FREE' | 'ONE_TIME' | 'SUBSCRIPTION_ONLY';
  price?: number;
  discountPrice?: number;
  language: string;
  durationMinutes: number;
  featured: boolean;
  averageRating?: number;
  totalRatings?: number;
  totalEnrollments: number;
  instructor: Instructor;
  category?: Category;
  tags: string[];
  requirements: string[];
  objectives: string[];
  sections: Section[];
  createdAt: string;
  updatedAt: string;
}

export interface Instructor {
  id: string;
  firstName: string;
  lastName: string;
  profileImageUrl?: string;
  bio?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Section {
  id: string;
  title: string;
  description?: string;
  displayOrder: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  type: string;
  durationMinutes?: number;
  displayOrder: number;
  previewable: boolean;
}

// Organization types
export interface Organization {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logoUrl?: string;
  website?: string;
  active: boolean;
  owner: {
    id: string;
    email: string;
    fullName: string;
  };
  memberCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrganizationMember {
  id: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    profileImageUrl?: string;
  };
  role: {
    id: string;
    name: string;
    description?: string;
  };
  status: 'PENDING' | 'ACTIVE' | 'SUSPENDED' | 'REMOVED';
  joinedAt?: string;
  invitedAt?: string;
}

// Role types
export interface Role {
  id: string;
  name: string;
  description?: string;
  type: 'SYSTEM' | 'ORGANIZATION';
  active: boolean;
  editable: boolean;
  priority: number;
  permissions: Permission[];
  organization?: {
    id: string;
    name: string;
    slug: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Permission {
  id: string;
  name: string;
  description?: string;
  resource: string;
  action: string;
  category?: string;
  displayOrder: number;
  active: boolean;
}

// Subscription types
export interface SubscriptionPlan {
  id: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  durationDays: number;
  trialDays: number;
  featured: boolean;
  features: string[];
  maxCourses?: number;
  unlimitedAccess: boolean;
}

export interface Subscription {
  id: string;
  status: 'TRIALING' | 'ACTIVE' | 'CANCELLED' | 'EXPIRED';
  startDate: string;
  endDate: string;
  trialEndDate?: string;
  cancelledAt?: string;
  autoRenew: boolean;
  plan: {
    id: string;
    name: string;
    slug: string;
  };
}

// Enrollment types
export interface Enrollment {
  id: string;
  courseId: string;
  courseTitle: string;
  courseThumbnail?: string;
  status: 'ACTIVE' | 'COMPLETED' | 'EXPIRED';
  progressPercentage: number;
  enrolledAt: string;
  completedAt?: string;
  expiresAt?: string;
}

// Audit types
export interface AuditLog {
  id: string;
  organizationId?: string;
  actorId: string;
  actorEmail: string;
  actorName?: string;
  actorRole?: string;
  action: string;
  resourceType: string;
  resourceId?: string;
  resourceName?: string;
  description?: string;
  changes?: string;
  ipAddress?: string;
  success: boolean;
  errorMessage?: string;
  createdAt: string;
}
