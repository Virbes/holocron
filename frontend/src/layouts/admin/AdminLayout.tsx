// @ts-nocheck
import { cn } from '@/lib/utils';
import { ScrollTop } from '@/components/app/ui/ScrollTop';
import { Toaster } from 'sonner';

import { Footer } from './Footer';
import { Header } from './Header';

interface Props {
    children: React.ReactNode
    isHeaderStatic?: boolean
}

export const AdminLayout = ({ children, isHeaderStatic = true }: Props) => {
    return (
        <div className="flex flex-col min-h-screen">
            <div className={cn(isHeaderStatic && "fixed top-0 left-0 right-0 z-50")}>
                <Header />
            </div>

            {isHeaderStatic && <div className="h-[60px]" />}

            <main>
                {children}
            </main>

            <Footer />

            <ScrollTop />
            <Toaster />
        </div>
    );
}