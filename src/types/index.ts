export type UserRole = 'provider' | 'student' | 'consumer';

export interface BaseUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Provider extends BaseUser {
  role: 'provider';
  institutionName: string;
  institutionAddress: string;
  contactPhone: string;
  foodServiceType: string;
  capacity: number;
  operatingHours: Record<string, any>;
}

export interface Student extends BaseUser {
  role: 'student';
  studentId: string;
  institution: string;
  course: string;
  year: number;
}

export interface Consumer extends BaseUser {
  role: 'consumer';
  organizationName: string;
  organizationType: 'ngo' | 'food_bank' | 'composting' | 'industrial';
  processingCapacity: number;
  acceptedWasteTypes: string[];
  location: {
    lat: number;
    lng: number;
  };
  certificationDetails: Record<string, any>;
}

export type User = Provider | Student | Consumer;


export interface MenuItem {
  id: string;
  menuId: string;
  foodItemName: string;
  estimatedQuantity: number;
  unit: string;
  nutritionalInfo: Record<string, any>;
  allergens: string[];
  imageUrl?: string;
}

export interface Menu {
  id: string;
  providerId: string;
  mealDate: string;
  mealPeriod: 'breakfast' | 'lunch' | 'dinner';
  status: 'draft' | 'published';
  items: MenuItem[];
  createdAt: string;
}

export interface WasteReport {
  id: string;
  providerId: string;
  wasteType: 'edible' | 'non_edible';
  foodItemName: string;
  quantity: number;
  unit: string;
  description: string;
  expiryEstimate?: string;
  locationDetails: string;
  images: string[];
  status: 'available' | 'requested' | 'allocated' | 'collected';
  createdAt: string;
}

export interface Feedback {
  id: string;
  studentId: string;
  providerId: string;
  menuItemId: string;
  overallRating: number;
  tasteRating: number;
  quantityRating: number;
  qualityRating: number;
  comments: string;
  images: string[];
  isAnonymous: boolean;
  createdAt: string;
}

export interface WasteRequest {
  id: string;
  consumerId: string;
  wasteReportId: string;
  requestedQuantity: number;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  collectionScheduledAt?: string;
  collectionCompletedAt?: string;
  notes: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'waste_available' | 'feedback_received' | 'request_update' | 'system';
  title: string;
  message: string;
  isRead: boolean;
  data?: Record<string, any>;
  createdAt: string;
}

export interface ButtonVariant {
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'error' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export interface InputProps {
  label?: string;
  error?: string;
  required?: boolean;
  helpText?: string;
}

export interface FormFieldProps extends InputProps {
  children: React.ReactNode;
}
