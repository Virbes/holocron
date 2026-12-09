// @ts-nocheck
import { Check, LogOut, Settings2, UserRound } from 'lucide-react';
import { useNavigate, Link } from "react-router-dom";
import { useViewer } from "@/viewer";

import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuPortal,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import type { SharedData } from '@/types';

const modes = [
    { value: 'admin', role: 'superadmin', label: 'Admin' },
    { value: 'organizer', role: 'organizer', label: 'Organizador' },
    { value: 'participant', role: 'participant', label: 'Participante' },
] as const;

export const DropdownUser = () => {
    const navigate = useNavigate();
    const { auth, signOut, switchRole, booting } = useViewer();

    if (booting) {
        return null;
    }

    if (!auth.user) {
        return (
            <Link to={"/login"} className="font-primary hidden md:block bg-gray-700 px-4 py-2 rounded hover:bg-gray-600 text-white">
                INICIAR SESIÓN
            </Link>
        );
    }

    const isSuperadmin = auth.roles?.includes('superadmin');

    const handleLogout = () => {
        signOut();
        navigate('/');
    };

    const handleSwitchMode = (mode: (typeof modes)[number]['value']) => {
        const selected = modes.find((item) => item.value === mode);
        if (!selected) return;
        switchRole(selected.role);
        const homes = { admin: '/admin/home', organizer: '/organizer/home', participant: '/participant/home' } as const;
        navigate(homes[selected.value]);
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="default"
                    className="font-primary bg-gray-700 px-4 py-2 rounded hover:bg-gray-600 text-white flex items-center gap-2 cursor-pointer"
                >
                    <UserRound />
                    {auth.user.username}
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-56" align="end" sideOffset={13}>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuGroup>
                    <DropdownMenuItem disabled>
                        Lorem
                        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem disabled>
                        Billing
                        <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate("/profile")}>
                        Perfil
                        <DropdownMenuShortcut>
                            <Settings2 />
                        </DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem disabled>
                        Keyboard shortcuts
                        <DropdownMenuShortcut>⌘K</DropdownMenuShortcut>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem disabled>Team</DropdownMenuItem>
                    {isSuperadmin && (
                        <DropdownMenuSub>
                            <DropdownMenuSubTrigger>Cambiar modo</DropdownMenuSubTrigger>
                            <DropdownMenuPortal>
                                <DropdownMenuSubContent>
                                    {modes.map((mode) => (
                                        <DropdownMenuItem
                                            key={mode.value}
                                            onClick={() => handleSwitchMode(mode.value)}
                                        >
                                            {mode.label}
                                            {auth.currentRole === mode.role && (
                                                <DropdownMenuShortcut>
                                                    <Check />
                                                </DropdownMenuShortcut>
                                            )}
                                        </DropdownMenuItem>
                                    ))}
                                </DropdownMenuSubContent>
                            </DropdownMenuPortal>
                        </DropdownMenuSub>
                    )}
                    <DropdownMenuSub>
                        <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
                        <DropdownMenuPortal>
                            <DropdownMenuSubContent>
                                <DropdownMenuItem disabled>Email</DropdownMenuItem>
                                <DropdownMenuItem disabled>Message</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem disabled>More...</DropdownMenuItem>
                            </DropdownMenuSubContent>
                        </DropdownMenuPortal>
                    </DropdownMenuSub>
                    <DropdownMenuItem disabled>
                        New Team
                        <DropdownMenuShortcut>⌘+T</DropdownMenuShortcut>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem disabled>GitHub</DropdownMenuItem>
                <DropdownMenuItem disabled>Support</DropdownMenuItem>
                <DropdownMenuItem disabled>API</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                    Log out
                    <DropdownMenuShortcut>
                        <LogOut />
                    </DropdownMenuShortcut>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};