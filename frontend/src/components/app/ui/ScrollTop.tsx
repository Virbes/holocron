// @ts-nocheck
import { Button } from '@/components/ui/button';
import { ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';

export const ScrollTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            setIsVisible(scrollY > 100);
        };

        window.addEventListener('scroll', handleScroll);

        // Cleanup function
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div 
            className={`fixed bottom-4 right-4 z-50 transition-all duration-300 ease-in-out transform ${
                isVisible 
                    ? 'opacity-100 translate-y-0 scale-100' 
                    : 'opacity-0 translate-y-2 scale-95 pointer-events-none'
            }`}
        >
            <Button
                variant="outline"
                className="w-11 h-11 rounded-2xl shadow-lg border-0 bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white hover:text-white cursor-pointer transition-all duration-200 hover:scale-105 focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 flex justify-center items-center"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
                <ArrowUp className="!w-5 !h-5" />
            </Button>
        </div>
    )
}