import { Route, Routes } from "react-router-dom";

import { ViewerProvider } from "./viewer";
import {
  AccountAppearance,
  AccountPassword,
  AccountProfile,
  AdminEventCreate,
  AdminEventEdit,
  AdminEventList,
  AdminHome,
  AdminUser,
  AdminUsers,
  EventSignup,
  ForgotPasswordScreen,
  LoginScreen,
  MemberResults,
  AccountEditPage,
  AccountProfilePage,
  NoticeScreen,
  OpsStatus,
  OrganizerHome,
  ParticipantCall,
  ParticipantEvents,
  ParticipantHome,
  PublicCall,
  PublicEvent,
  PublicEvents,
  PublicHome,
  PublicResult,
  PublicResults,
  RegisterScreen,
  ResetPasswordScreen,
  RoleScreen,
  TermsScreen,
  VerifiedScreen,
} from "./studio/Screens";

export function App() {
  return (
    <ViewerProvider>
      <Routes>
        <Route path="/" element={<PublicHome />} />
        <Route path="/events" element={<PublicEvents />} />
        <Route path="/events/:slug" element={<PublicEvent />} />
        <Route path="/events/:slug/call-for-participation" element={<PublicCall />} />
        <Route path="/events/:slug/register" element={<EventSignup />} />
        <Route path="/results" element={<PublicResults />} />
        <Route path="/results/:slug" element={<PublicResult />} />
        <Route path="/terms-and-conditions" element={<TermsScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen />} />
        <Route path="/forgot-password" element={<ForgotPasswordScreen />} />
        <Route path="/reset-password" element={<ResetPasswordScreen />} />
        <Route path="/select-role" element={<RoleScreen />} />
        <Route path="/verification-notice" element={<NoticeScreen />} />
        <Route path="/verify-email" element={<VerifiedScreen />} />
        <Route path="/participant/home" element={<ParticipantHome />} />
        <Route path="/participant/events" element={<ParticipantEvents />} />
        <Route path="/participant/events/:slug/call-for-participation" element={<ParticipantCall />} />
        <Route path="/participant/results" element={<MemberResults />} />
        <Route path="/organizer/home" element={<OrganizerHome />} />
        <Route path="/profile" element={<AccountProfilePage />} />
        <Route path="/profile/edit" element={<AccountEditPage />} />
        <Route path="/admin/home" element={<AdminHome />} />
        <Route path="/admin/events" element={<AdminEventList />} />
        <Route path="/admin/events/create" element={<AdminEventCreate />} />
        <Route path="/admin/events/:id/edit" element={<AdminEventEdit />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/users/:id" element={<AdminUser />} />
        <Route path="/settings/profile" element={<AccountProfile />} />
        <Route path="/settings/password" element={<AccountPassword />} />
        <Route path="/settings/appearance" element={<AccountAppearance />} />
        <Route path="/estado" element={<OpsStatus />} />
      </Routes>
    </ViewerProvider>
  );
}
