import type { LucideIcon } from "lucide-react";
import type { Event } from "./event";

export interface Auth {
  user: User | null;
  roles: string[];
  currentRole: string | null;
}

export interface BaseEntity {
  created_by?: User | number | null;
  updated_by?: User | number | null;
  deleted_by?: User | number | null;

  created_at: string | null;
  updated_at: string | null;
  deleted_at: string | null;
}

export interface BreadcrumbItem {
  title: string;
  href: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export interface NavItem {
  title: string;
  href: string;
  icon?: LucideIcon | null;
  isActive?: boolean;
}

export interface SharedData {
  name: string;
  quote: { message: string; author: string };
  auth: Auth;
  sidebarOpen: boolean;
  [key: string]: unknown;
}

export interface User {
  id: number;
  username: string;
  firstname: string;
  lastname: string;
  fullname: string;
  email: string;
  photo: string | null;
  photo_url: string | null;
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
  gender: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  registered_events: Event[];

  [key: string]: unknown;
}

export type * from "./event";
export type * from "./datatable";
