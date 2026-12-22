// src/lib/cmsTypes.ts

export type ProjectStatus = 'draft' | 'pending_approval' | 'published' | 'rejected';
export type ProjectMode = 'On Ground' | 'Online' | 'Hybrid';
export type AdminRole = 'PRESIDENT' | 'SECRETARY' | 'BOD_MEMBER';

export type CmsGalleryPhoto = {
  id: string;
  url: string;
  caption?: string;
  mediaId?: string;
};

export type CmsAvenue = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  displayOrder: number;
  isActive: boolean;
  projectCount?: number;
  createdAt: string;
  updatedAt: string;
};

export type CmsProject = {
  id: string;
  slug: string;
  title: string;
  category: string;
  avenueId?: string;
  shortDescription: string;
  fullDescription: string;
  date: string;
  year: string;
  location?: string;
  mode: ProjectMode;
  organisingTeam?: string;
  objective?: string;
  outcomes?: string;
  coverImage: string;
  galleryImages: CmsGalleryPhoto[];
  featured: boolean;
  showOnHomepage?: boolean;
  status: ProjectStatus;
  createdByAdminId?: string;
  createdByName?: string;
  approvalNote?: string;
  reviewedByAdminId?: string;
  reviewedAt?: string;
  createdAt: string;
  updatedAt: string;
};

export type CmsEventStatus = 'Upcoming' | 'Completed' | 'Cancelled';

export type CmsEvent = {
  id: string;
  title: string;
  posterImage?: string;
  shortDescription: string;
  fullDescription: string;
  eventDate: string; // YYYY-MM-DD or TBD
  displayDate?: string;
  startTime?: string;
  endTime?: string;
  venue?: string;
  category: string;
  registrationLink?: string;
  contactPerson?: string;
  contactDetails?: string;
  eventStatus: CmsEventStatus;
  publishStatus: ProjectStatus;
  linkedProjectId?: string;
  linkedProjectSlug?: string;
  createdAt: string;
  updatedAt: string;
};

export type CmsMedia = {
  id: string;
  filename: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  width?: number;
  height?: number;
  associatedProject?: string;
  uploadedByAdminId?: string;
  createdAt: string;
};

export type CmsAdmin = {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  assignedAvenueIds: string[];
  isActive?: boolean;
  tokenVersion?: number;
  passwordHash: string;
  createdAt: string;
};
