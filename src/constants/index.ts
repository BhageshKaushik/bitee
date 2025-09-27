export const ROUTES = {
  // Authentication
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  
  // Provider routes
  PROVIDER_DASHBOARD: '/provider/dashboard',
  PROVIDER_MENU: '/provider/menu',
  PROVIDER_WASTE: '/provider/waste',
  PROVIDER_FEEDBACK: '/provider/feedback',
  PROVIDER_CONSUMERS: '/provider/consumers',
  PROVIDER_REPORTS: '/provider/reports',
  
  // Student routes
  STUDENT_DASHBOARD: '/student/dashboard',
  STUDENT_MENU: '/student/menu',
  STUDENT_FEEDBACK: '/student/feedback',
  STUDENT_WASTE_REPORT: '/student/waste-report',
  
  // Consumer routes
  CONSUMER_DASHBOARD: '/consumer/dashboard',
  CONSUMER_MARKETPLACE: '/consumer/marketplace',
  CONSUMER_REQUESTS: '/consumer/requests',
  CONSUMER_SCHEDULE: '/consumer/schedule',
  CONSUMER_REPORTS: '/consumer/reports',
  
  // Shared routes
  PROFILE: '/profile',
  NOTIFICATIONS: '/notifications',
  HELP: '/help',
  ABOUT: '/about',
} as const;

export const USER_ROLES = {
  PROVIDER: 'provider',
  STUDENT: 'student',
  CONSUMER: 'consumer',
} as const;

export const WASTE_TYPES = {
  EDIBLE: 'edible',
  NON_EDIBLE: 'non_edible',
} as const;

export const MEAL_PERIODS = {
  BREAKFAST: 'breakfast',
  LUNCH: 'lunch',
  DINNER: 'dinner',
} as const;

export const REQUEST_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  COMPLETED: 'completed',
} as const;

export const WASTE_STATUS = {
  AVAILABLE: 'available',
  REQUESTED: 'requested',
  ALLOCATED: 'allocated',
  COLLECTED: 'collected',
} as const;

export const NOTIFICATION_TYPES = {
  WASTE_AVAILABLE: 'waste_available',
  FEEDBACK_RECEIVED: 'feedback_received',
  REQUEST_UPDATE: 'request_update',
  SYSTEM: 'system',
} as const;

export const UNITS = [
  'kg',
  'g',
  'portions',
  'servings',
  'containers',
  'pieces',
  'liters',
  'ml',
] as const;

export const ALLERGENS = [
  'Gluten',
  'Dairy',
  'Eggs',
  'Fish',
  'Shellfish',
  'Tree Nuts',
  'Peanuts',
  'Soy',
  'Sesame',
] as const;

export const CONSUMER_TYPES = {
  NGO: 'ngo',
  FOOD_BANK: 'food_bank',
  COMPOSTING: 'composting',
  INDUSTRIAL: 'industrial',
} as const;
