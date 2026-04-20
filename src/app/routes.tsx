import { createBrowserRouter, Navigate } from 'react-router';
import { PhoneLayout } from './components/Layout';

// Onboarding
import { SplashScreen, WelcomeScreen, LocationPermissionScreen, NotificationPermissionScreen } from './screens/Onboarding';
// Auth
import { SignInScreen, OTPScreen } from './screens/Auth';
// Map
import { HomeMapScreen, MapSearchScreen, MapFilterScreen } from './screens/Map';
// Report
import {
  CategoryQuickSelectScreen, ReportPinDropScreen, ReportLocationConfirmScreen,
  ReportCategoryScreen, ReportPhotoScreen, ReportVideoScreen, ReportDescriptionScreen,
  ReportSeverityScreen, ReportContactScreen, ReportReviewScreen,
  ReportSubmittingScreen, ReportSuccessScreen,
} from './screens/Report';
// Issues
import {
  MyReportsScreen, MyReportsEmptyScreen, IssueDetailScreen, IssueTimelineScreen,
  IssueCommentsScreen, UpvoteScreen, ShareIssueScreen, EditDraftScreen, DraftSavedScreen,
  IssueResolvedScreen, FeedbackScreen, DuplicateReportScreen,
} from './screens/Issues';
// Notifications
import { NotificationsScreen, NotificationDetailScreen } from './screens/Notifications';
// Community
import { CommunityScreen, CommunityIssueDetailScreen } from './screens/Community';
// Dashboard
import { WardDashboardScreen, MyReportsDashboardScreen, InsightsDetailScreen } from './screens/Dashboard';
// Profile
import {
  ProfileScreen, SettingsScreen, LanguageSelectionScreen,
  AccessibilitySettingsScreen, HelpFAQScreen, ContactSupportScreen,
} from './screens/Profile';
// Error states
import { OfflineScreen, ErrorStateScreen, PermissionDeniedScreen } from './screens/ErrorStates';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: PhoneLayout,
    children: [
      { index: true, element: <Navigate to="/splash" replace /> },

      // Onboarding
      { path: 'splash', Component: SplashScreen },
      { path: 'welcome', Component: WelcomeScreen },
      { path: 'permissions/location', Component: LocationPermissionScreen },
      { path: 'permissions/notification', Component: NotificationPermissionScreen },

      // Auth
      { path: 'auth/signin', Component: SignInScreen },
      { path: 'auth/otp', Component: OTPScreen },

      // Map (main tab)
      { path: 'map', Component: HomeMapScreen },
      { path: 'map/search', Component: MapSearchScreen },
      { path: 'map/filter', Component: MapFilterScreen },

      // Report flow
      { path: 'report/start', Component: CategoryQuickSelectScreen },
      { path: 'report/pin', Component: ReportPinDropScreen },
      { path: 'report/confirm-location', Component: ReportLocationConfirmScreen },
      { path: 'report/category', Component: ReportCategoryScreen },
      { path: 'report/photos', Component: ReportPhotoScreen },
      { path: 'report/video', Component: ReportVideoScreen },
      { path: 'report/description', Component: ReportDescriptionScreen },
      { path: 'report/severity', Component: ReportSeverityScreen },
      { path: 'report/contact', Component: ReportContactScreen },
      { path: 'report/review', Component: ReportReviewScreen },
      { path: 'report/submitting', Component: ReportSubmittingScreen },
      { path: 'report/success', Component: ReportSuccessScreen },

      // My Reports
      { path: 'my-reports', Component: MyReportsScreen },
      { path: 'my-reports/empty', Component: MyReportsEmptyScreen },

      // Issues
      { path: 'issue/:id', Component: IssueDetailScreen },
      { path: 'issue/:id/timeline', Component: IssueTimelineScreen },
      { path: 'issue/:id/comments', Component: IssueCommentsScreen },
      { path: 'issue/:id/upvote', Component: UpvoteScreen },
      { path: 'issue/:id/share', Component: ShareIssueScreen },
      { path: 'issue/:id/resolved', Component: IssueResolvedScreen },
      { path: 'issue/:id/feedback', Component: FeedbackScreen },
      { path: 'issue/:id/duplicate', Component: DuplicateReportScreen },

      // Drafts
      { path: 'drafts/edit', Component: EditDraftScreen },
      { path: 'drafts/saved', Component: DraftSavedScreen },

      // Notifications
      { path: 'notifications', Component: NotificationsScreen },
      { path: 'notifications/:id', Component: NotificationDetailScreen },

      // Community
      { path: 'community', Component: CommunityScreen },
      { path: 'community/:id', Component: CommunityIssueDetailScreen },

      // Dashboard
      { path: 'dashboard', Component: WardDashboardScreen },
      { path: 'dashboard/my-reports', Component: MyReportsDashboardScreen },
      { path: 'dashboard/insights', Component: InsightsDetailScreen },

      // Profile
      { path: 'profile', Component: ProfileScreen },
      { path: 'settings', Component: SettingsScreen },
      { path: 'settings/language', Component: LanguageSelectionScreen },
      { path: 'settings/accessibility', Component: AccessibilitySettingsScreen },
      { path: 'settings/help', Component: HelpFAQScreen },
      { path: 'settings/support', Component: ContactSupportScreen },

      // Error states
      { path: 'offline', Component: OfflineScreen },
      { path: 'error', Component: ErrorStateScreen },
      { path: 'permission-denied', Component: PermissionDeniedScreen },
    ],
  },
]);
