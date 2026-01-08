import Dexie, { type Table } from 'dexie';
import type { Course, User, Organization, Enrollment } from '../types';

export interface CachedCourse extends Course {
  cachedAt: number;
}

export interface CachedUser extends User {
  cachedAt: number;
}

export interface CachedOrganization extends Organization {
  cachedAt: number;
}

export class CoursePlatformDB extends Dexie {
  courses!: Table<CachedCourse>;
  users!: Table<CachedUser>;
  organizations!: Table<CachedOrganization>;
  enrollments!: Table<Enrollment>;

  constructor() {
    super('CoursePlatformDB');
    
    this.version(1).stores({
      courses: 'id, slug, status, featured, cachedAt',
      users: 'id, email, cachedAt',
      organizations: 'id, slug, cachedAt',
      enrollments: 'id, courseId, status',
    });
  }

  async clearExpiredCache(maxAge: number = 3600000) {
    const now = Date.now();
    await this.courses.where('cachedAt').below(now - maxAge).delete();
    await this.users.where('cachedAt').below(now - maxAge).delete();
    await this.organizations.where('cachedAt').below(now - maxAge).delete();
  }
}

export const db = new CoursePlatformDB();
