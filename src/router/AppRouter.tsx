import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { ROUTES } from '../constants';

// Layouts
import AuthLayout from '../components/layout/AuthLayout';
import DashboardLayout from '../components/layout/DashboardLayout';
import LandingLayout from '../components/layout/LandingLayout';

// Pages
import LandingPage from '../pages/landing/LandingPage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import AboutPage from '../pages/shared/AboutPage';
import HelpPage from '../pages/shared/HelpPage';
import NotificationsPage from '../pages/shared/NotificationsPage';
import ProfilePage from '../pages/shared/ProfilePage';
import ProviderDashboard from '../pages/provider/ProviderDashboard';
import MenuManagement from '../pages/provider/MenuManagement';
import WasteReporting from '../pages/provider/WasteReporting';
import FeedbackAnalytics from '../pages/provider/FeedbackAnalytics';
import ConsumerConnections from '../pages/provider/ConsumerConnections';
import ProviderReports from '../pages/provider/ProviderReports';
import StudentDashboard from '../pages/student/StudentDashboard';
import DailyMenuPage from '../pages/student/DailyMenuPage';
import FeedbackSubmissionPage from '../pages/student/FeedbackSubmissionPage';
import StudentWasteReportPage from '../pages/student/StudentWasteReportPage';
import ConsumerDashboard from '../pages/consumer/ConsumerDashboard';
import WasteMarketplace from '../pages/consumer/WasteMarketplace';
import RequestManagement from '../pages/consumer/RequestManagement';
import CollectionSchedule from '../pages/consumer/CollectionSchedule';
import ConsumerReports from '../pages/consumer/ConsumerReports';

// Protected Route
import ProtectedRoute from './ProtectedRoute';
import { USER_ROLES } from '../constants';
import App from '../App';

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      // Public Routes
      {
        path: '/',
        element: <LandingLayout />,
        children: [
          { index: true, element: <LandingPage /> },
        ]
      },
      {
        element: <AuthLayout />,
        children: [
          { path: ROUTES.LOGIN, element: <LoginPage /> },
          { path: ROUTES.REGISTER, element: <RegisterPage /> },
          { path: ROUTES.FORGOT_PASSWORD, element: <ForgotPasswordPage /> },
        ],
      },
      { path: ROUTES.ABOUT, element: <AboutPage /> },
      { path: ROUTES.HELP, element: <HelpPage /> },

      // Protected Dashboard Routes
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <DashboardLayout />,
            children: [
              // Redirect base dashboard path
              { path: '/dashboard', element: <Navigate to="/" replace /> },

              // Provider Routes
              { path: ROUTES.PROVIDER_DASHBOARD, element: <ProtectedRoute allowedRoles={[USER_ROLES.PROVIDER]}><ProviderDashboard /></ProtectedRoute> },
              { path: ROUTES.PROVIDER_MENU, element: <ProtectedRoute allowedRoles={[USER_ROLES.PROVIDER]}><MenuManagement /></ProtectedRoute> },
              { path: ROUTES.PROVIDER_WASTE, element: <ProtectedRoute allowedRoles={[USER_ROLES.PROVIDER]}><WasteReporting /></ProtectedRoute> },
              { path: ROUTES.PROVIDER_FEEDBACK, element: <ProtectedRoute allowedRoles={[USER_ROLES.PROVIDER]}><FeedbackAnalytics /></ProtectedRoute> },
              { path: ROUTES.PROVIDER_CONSUMERS, element: <ProtectedRoute allowedRoles={[USER_ROLES.PROVIDER]}><ConsumerConnections /></ProtectedRoute> },
              { path: ROUTES.PROVIDER_REPORTS, element: <ProtectedRoute allowedRoles={[USER_ROLES.PROVIDER]}><ProviderReports /></ProtectedRoute> },
              
              // Student Routes
              { path: ROUTES.STUDENT_DASHBOARD, element: <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}><StudentDashboard /></ProtectedRoute> },
              { path: ROUTES.STUDENT_MENU, element: <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}><DailyMenuPage /></ProtectedRoute> },
              { path: ROUTES.STUDENT_FEEDBACK, element: <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}><FeedbackSubmissionPage /></ProtectedRoute> },
              { path: ROUTES.STUDENT_WASTE_REPORT, element: <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}><StudentWasteReportPage /></ProtectedRoute> },
              
              // Consumer Routes
              { path: ROUTES.CONSUMER_DASHBOARD, element: <ProtectedRoute allowedRoles={[USER_ROLES.CONSUMER]}><ConsumerDashboard /></ProtectedRoute> },
              { path: ROUTES.CONSUMER_MARKETPLACE, element: <ProtectedRoute allowedRoles={[USER_ROLES.CONSUMER]}><WasteMarketplace /></ProtectedRoute> },
              { path: ROUTES.CONSUMER_REQUESTS, element: <ProtectedRoute allowedRoles={[USER_ROLES.CONSUMER]}><RequestManagement /></ProtectedRoute> },
              { path: ROUTES.CONSUMER_SCHEDULE, element: <ProtectedRoute allowedRoles={[USER_ROLES.CONSUMER]}><CollectionSchedule /></ProtectedRoute> },
              { path: ROUTES.CONSUMER_REPORTS, element: <ProtectedRoute allowedRoles={[USER_ROLES.CONSUMER]}><ConsumerReports /></ProtectedRoute> },
              
              // Shared Protected Routes
              { path: ROUTES.PROFILE, element: <ProfilePage /> },
              { path: ROUTES.NOTIFICATIONS, element: <NotificationsPage /> },
            ]
          }
        ]
      },
    ],
  },
]);

const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
