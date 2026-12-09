/* eslint-disable react-refresh/only-export-components */
import { useQueryClient } from "@tanstack/react-query";
import { createContext, useContext, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

import type { User as SessionUser } from "./api/auth";
import { clearToken, getToken, setToken } from "./auth/session";
import { useSession } from "./hooks/useSession";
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
  booting: boolean;
  signIn: (accessToken: string, user: SessionUser) => void;
  signOut: () => void;
  switchRole: (role: Role) => void;
};

const ViewerContext = createContext<Viewer | null>(null);

const forcedPrefixes = ["/admin", "/participant", "/organizer", "/profile", "/settings", "/select-role"];

function asAccount(user: SessionUser): typeof mockUser {
  const fullname = `${user.firstname} ${user.lastname}`.trim();
  return {
    ...mockUser,
    id: user.id,
    username: user.username,
    firstname: user.firstname,
    lastname: user.lastname,
    fullname,
    name: fullname,
    email: user.email,
    gender: user.gender,
    email_verified_at: user.email_verified ? new Date().toISOString() : "",
    photo: user.photo ?? null,
    photo_url: user.photo_url ?? null,
    avatar: null,
    phone: user.phone ?? "",
    address: user.address ?? "",
    city: user.city ?? "",
    state: user.state ?? "",
    zip: user.zip ?? "",
    country: user.country ?? "",
    registered_events: [],
    roles: [{ name: "participant" }],
  };
}

export function ViewerProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const queryClient = useQueryClient();
  const session = useSession();
  const [mockSignedIn, setMockSignedIn] = useState(false);
  const [mockRole, setMockRole] = useState<Role>("superadmin");
  const forced = forcedPrefixes.some((prefix) => location.pathname.startsWith(prefix));
  const account = session.data ? asAccount(session.data) : null;
  const booting = getToken() !== null && session.data === undefined && !session.isError;
  // La maqueta de los portales sigue visible sin sesión. Una sesión real manda.
  const showMock = account === null && !booting && (mockSignedIn || forced);

  const value: Viewer = {
    name: "Holocron",
    quote: { message: "Cada carrera deja un registro.", author: "Holocron" },
    url: `${location.pathname}${location.search}`,
    auth: {
      user: account ?? (showMock ? mockUser : null),
      roles: account
        ? ["participant"]
        : showMock
          ? ["superadmin", "organizer", "participant"]
          : [],
      currentRole: account ? "participant" : showMock ? mockRole : null,
    },
    flash: {},
    booting,
    signIn(accessToken, user) {
      setToken(accessToken);
      queryClient.setQueryData(["session"], user);
    },
    signOut() {
      clearToken();
      queryClient.setQueryData(["session"], null);
      setMockSignedIn(false);
    },
    switchRole(next) {
      if (account) return;
      setMockSignedIn(true);
      setMockRole(next);
    },
  };

  return (
    <ViewerContext.Provider value={value}>{booting ? null : children}</ViewerContext.Provider>
  );
}

export function useViewer() {
  const viewer = useContext(ViewerContext);
  if (!viewer) throw new Error("la vista se renderizó fuera del visor");
  return viewer;
}
