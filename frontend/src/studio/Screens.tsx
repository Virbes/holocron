import type { ComponentType } from "react";
import { useParams } from "react-router-dom";

import Appearance from "@/modules/admin/pages/settings/appearance";
import Password from "@/modules/admin/pages/settings/password";
import ProfileSettings from "@/modules/admin/pages/settings/profile";
import AdminDashboard from "@/modules/admin/pages/Dashboard";
import UserDetail from "@/modules/admin/pages/users/UserDetail";
import Users from "@/modules/admin/pages/users/Users";
import EmailVerification from "@/modules/auth/pages/EmailVerification";
import ForgotPassword from "@/modules/auth/pages/ForgotPassword";
import Login from "@/modules/auth/pages/login";
import Register from "@/modules/auth/pages/Register";
import ResetPassword from "@/modules/auth/pages/ResetPassword";
import RoleSelection from "@/modules/auth/pages/RoleSelection";
import VerificationNotice from "@/modules/auth/pages/VerificationNotice";
import CreateEvent from "@/modules/events/pages/admin/create/CreateEvent";
import AdminEvents from "@/modules/events/pages/admin/events-table/Events";
import CallForParticipation from "@/modules/events/pages/detail/CallForParticipation";
import EventDetail from "@/modules/events/pages/detail/Event";
import Events from "@/modules/events/pages/Events";
import EventRegister from "@/modules/events/pages/register/Register";
import Home from "@/modules/home/pages/Home";
import Terms from "@/modules/home/pages/terms-and-conditions/Index";
import MyProfile from "@/modules/participant/pages/profile/MyProfile";
import ProfileEdit from "@/modules/participant/pages/profile/Settings";
import Result from "@/modules/results/pages/Result";
import Results from "@/modules/results/pages/Results";
import ParticipantResults from "@/modules/results/pages/participant/Results";
import { StatusPage } from "@/pages/StatusPage";

import {
  adminStats,
  eventList,
  eventOptions,
  mockUser,
  nightRun,
  resultRows,
  trail,
  userDetail,
  usersPage,
} from "./fixtures";

function asScreen<P>(component: unknown) {
  return component as ComponentType<P>;
}

const HomeView = asScreen<{ nextEvents: unknown; layout: string }>(Home);
const EventsView = asScreen<{ events: unknown; layout: string }>(Events);
const EventView = asScreen<{ event: unknown; layout: string }>(EventDetail);
const CallView = asScreen<{ layout: string }>(CallForParticipation);
const SignupView = asScreen<{ event: unknown; user: unknown }>(EventRegister);
const ResultsView = asScreen<{ events: unknown; layout: string }>(Results);
const MemberResultsView = asScreen<{ events: unknown }>(ParticipantResults);
const ResultView = asScreen<{ event: unknown; resultsByCategory: unknown; overallResults: unknown }>(Result);
const LoginView = asScreen<{ canResetPassword: boolean }>(Login);
const RegisterView = asScreen<Record<string, never>>(Register);
const RoleView = asScreen<{ user: unknown; roles: string[] }>(RoleSelection);
const NoticeView = asScreen<Record<string, never>>(VerificationNotice);
const VerifiedView = asScreen<Record<string, never>>(EmailVerification);
const DashboardView = asScreen<{ stats: unknown }>(AdminDashboard);
const AdminEventsView = asScreen<{ events: unknown }>(AdminEvents);
const CreateView = asScreen<Record<string, unknown>>(CreateEvent);
const UsersView = asScreen<Record<string, unknown>>(Users);
const UserView = asScreen<Record<string, unknown>>(UserDetail);
const ProfileSettingsView = asScreen<{ mustVerifyEmail: boolean }>(ProfileSettings);
const PasswordView = asScreen<Record<string, never>>(Password);
const AppearanceView = asScreen<Record<string, never>>(Appearance);
const MyProfileView = asScreen<Record<string, never>>(MyProfile);
const ProfileEditView = asScreen<Record<string, never>>(ProfileEdit);
const TermsView = asScreen<Record<string, never>>(Terms);

const catalog = [trail, nightRun];

function findEvent(slug: string | undefined) {
  return catalog.find((event) => event.slug === slug) ?? trail;
}

export function PublicHome() {
  return <HomeView nextEvents={catalog} layout="public" />;
}

export function ParticipantHome() {
  return <HomeView nextEvents={catalog} layout="participant" />;
}

export function OrganizerHome() {
  return <HomeView nextEvents={catalog} layout="organizer" />;
}

export function PublicEvents() {
  return <EventsView events={eventList} layout="public" />;
}

export function ParticipantEvents() {
  return <EventsView events={eventList} layout="participant" />;
}

export function PublicEvent() {
  const { slug } = useParams();
  return <EventView event={findEvent(slug)} layout="public" />;
}

export function PublicCall() {
  return <CallView layout="public" />;
}

export function ParticipantCall() {
  return <CallView layout="participant" />;
}

export function EventSignup() {
  const { slug } = useParams();
  return <SignupView event={findEvent(slug)} user={mockUser} />;
}

export function PublicResults() {
  return <ResultsView events={catalog} layout="public" />;
}

export function MemberResults() {
  return <MemberResultsView events={catalog} />;
}

export function PublicResult() {
  const { slug } = useParams();
  const event = findEvent(slug);
  return <ResultView event={event} resultsByCategory={{ "10K": resultRows }} overallResults={resultRows} />;
}

export function LoginScreen() {
  return <LoginView canResetPassword />;
}

export function RoleScreen() {
  return (
    <RoleView
      user={{ id: mockUser.id, firstname: mockUser.firstname, lastname: mockUser.lastname, email: mockUser.email }}
      roles={["superadmin", "organizer", "participant"]}
    />
  );
}

export function NoticeScreen() {
  return <NoticeView />;
}

export function VerifiedScreen() {
  return <VerifiedView />;
}

export function ForgotPasswordScreen() {
  return <ForgotPassword />;
}

export function ResetPasswordScreen() {
  return <ResetPassword />;
}

export function AdminHome() {
  return <DashboardView stats={adminStats} />;
}

export function AdminEventList() {
  return <AdminEventsView events={eventList} />;
}

export function AdminEventCreate() {
  return <CreateView {...eventOptions} />;
}

export function AdminEventEdit() {
  return <CreateView event={trail} {...eventOptions} />;
}

export function AdminUsers() {
  return <UsersView {...usersPage} />;
}

export function AdminUser() {
  return <UserView {...userDetail} />;
}

export function AccountProfile() {
  return <ProfileSettingsView mustVerifyEmail={false} />;
}

export function AccountPassword() {
  return <PasswordView />;
}

export function AccountAppearance() {
  return <AppearanceView />;
}

export function OpsStatus() {
  return (
    <div className="ops">
      <StatusPage />
    </div>
  );
}

export function AccountProfilePage() {
  return <MyProfileView />;
}

export function AccountEditPage() {
  return <ProfileEditView />;
}

export function RegisterScreen() {
  return <RegisterView />;
}

export function TermsScreen() {
  return <TermsView />;
}
