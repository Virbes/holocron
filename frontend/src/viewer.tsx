/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

import { mockUser } from "./studio/fixtures";

type Role = "superadmin" | "organizer" | "participant";

type Viewer = {
  name: string;
  quote: { message: string; author: string };
  url: string;
  auth: {
    user: typeof mockUser | null;
    roles: string[];
    currentRole: Role | null;
  };
  flash: Record<string, unknown>;
  signIn: () => void;
  signOut: () => void;
  switchRole: (role: Role) => void;
};

const ViewerContext = createContext<Viewer | null>(null);

const forcedPrefixes = ["/admin", "/participant", "/organizer", "/profile", "/settings", "/select-role"];

export function ViewerProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [signedIn, setSignedIn] = useState(false);
  const [role, setRole] = useState<Role>("superadmin");
  const forced = forcedPrefixes.some((prefix) => location.pathname.startsWith(prefix));
  const visible = signedIn || forced;

  const value: Viewer = {
    name: "Holocron",
    quote: { message: "Cada carrera deja un registro.", author: "Holocron" },
    url: `${location.pathname}${location.search}`,
    auth: {
      user: visible ? mockUser : null,
      roles: visible ? ["superadmin", "organizer", "participant"] : [],
      currentRole: visible ? role : null,
    },
    flash: {},
    signIn() {
      setSignedIn(true);
      setRole("superadmin");
    },
    signOut() {
      setSignedIn(false);
    },
    switchRole(next) {
      setSignedIn(true);
      setRole(next);
    },
  };

  return <ViewerContext.Provider value={value}>{children}</ViewerContext.Provider>;
}

export function useViewer() {
  const viewer = useContext(ViewerContext);
  if (!viewer) throw new Error("la vista se renderizó fuera del visor");
  return viewer;
}
