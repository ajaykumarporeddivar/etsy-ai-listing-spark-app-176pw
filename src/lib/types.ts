export type ApiResponse<T> = { ok: boolean; data?: T; error?: string };
export type SortDir = 'asc' | 'desc';

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
  plan: string;
  avatar: string;
  joinedAt: string;
}

export type ListingRequestStatus =
  | 'Draft'
  | 'Pending Spark'
  | 'Spark Generated'
  | 'Review Needed'
  | 'Approved'
  | 'Exported'
  | 'Archived';

export type ListingRequestPriority = 'High' | 'Medium' | 'Low';

export interface ListingRequest {
  id: string;
  createdAt: string;
  updatedAt: string;
  productName: string;
  productCategory: string;
  targetKeywords: string[];
  sourceMaterial: string; // Detailed description for AI input
  status: ListingRequestStatus;
  priority: ListingRequestPriority;
  outputScore?: number; // Score from evaluation report, if Spark Generated
  notes?: string;
}