// @ts-nocheck
import { useToggle } from '@/hooks/useToggle';
import { Link } from "react-router-dom";
import { useViewer } from "@/viewer";
import { DropdownUser } from '@/components/app/auth/DropdownUser';
import ShinyText from '@/components/reactbits/ShinyText';
import { NavLinkUnderline } from '@/components/reactbits/NavLinkUnderline';

import type { SharedData } from '@/types';


const links = [
    {
        label: 'Eventos',
        href: "/events"
    },

    {
        label: 'Resultados',
        href: "/results"
    },
    {
        label: 'Servicios',
        href: '#'
    },
    {
        label: 'Contacto',
        href: '#'
    },
]

const getPathname = (href: string) =>
    href.startsWith('http') ? new URL(href).pathname : href;

const isLinkActive = (pathname: string, href: string) => {
    const linkPath = getPathname(href);
    if (linkPath === '#') return false;
    return pathname === linkPath || (linkPath !== '/' && pathname.startsWith(linkPath + '/'));
};

export const Header = () => {
    const [isOpen, toggleMenu] = useToggle(false);
    const page = useViewer();
    const { name } = page;
    const pathname = page.url.startsWith('http')
        ? new URL(page.url).pathname
        : page.url.split('?')[0];

    return (
        <header className="bg-gray-900 text-white flex justify-between items-center md:px-20 md:py-3">
            <h1 className="text-xl font-bold m-0">
                <Link to="/">
                    <ShinyText text={name} disabled={false} speed={25} />
                </Link>
            </h1>


            <nav className="hidden md:flex space-x-4">
                <ul className="flex m-0">
                    {links.map((link, index) => {
                        const active = isLinkActive(pathname, link.href);
                        return (
                            <li key={index} className="hover:bg-gray-800 rounded-md">
                                <span className="flex flex-col items-center">
                                    <Link
                                        to={link.href}
                                        className={`block font-primary px-4 py-1 transition-colors ${
                                            active
                                                ? 'text-white'
                                                : 'text-gray-300 hover:text-gray-300'
                                        }`}
                                    >
                                        {link.label}
                                    </Link>
                                    <NavLinkUnderline active={active} width={40} />
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <DropdownUser />

            <button onClick={toggleMenu} className="md:hidden">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                </svg>
            </button>

            {isOpen && (
                <nav className="absolute top-16 left-0 w-full bg-gray-900 text-white md:hidden z-10">
                    <ul className="flex flex-col space-y-4 p-4">
                        {links.map((link, index) => {
                            const active = isLinkActive(pathname, link.href);
                            return (
                                <li key={index}>
                                    <span className="flex flex-col items-start">
                                        <Link
                                            to={link.href}
                                            onClick={toggleMenu}
                                            className={`block font-primary py-1 transition-colors ${
                                                active ? 'text-white' : 'text-gray-300 hover:text-gray-300'
                                            }`}
                                        >
                                            {link.label}
                                        </Link>
                                        <NavLinkUnderline active={active} width={40} />
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            )}
        </header>
    );
}



