// @ts-nocheck
import { Footer } from './Footer';
import { Header } from './Header';
interface Props {
    children: React.ReactNode
}

export const OrganizerLayout = ({ children }: Props) => {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />

            <main className="flex-grow flex flex-col items-center justify-center space-y-4 relative overflow-hidden">
                {children}
            </main>

            <Footer />
        </div>
    );
}