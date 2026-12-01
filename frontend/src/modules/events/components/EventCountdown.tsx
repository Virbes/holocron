// @ts-nocheck
import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface EventCountdownProps {
    eventDate: string;
    variant?: 'hero' | 'standalone';
}

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

export function EventCountdown({ eventDate, variant = 'hero' }: EventCountdownProps) {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const difference = new Date(eventDate).getTime() - new Date().getTime();
            
            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60)
                });
            } else {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
            }
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);

        return () => clearInterval(timer);
    }, [eventDate]);

    const isEventStarted = timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0;

    if (isEventStarted) {
        return (
            <div className="text-center">
                <div className="inline-flex items-center space-x-2 bg-green-500/20 text-green-100 px-4 py-2 rounded-full">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-medium">¡El evento ha comenzado!</span>
                </div>
            </div>
        );
    }

    // Variante hero - más compacta y elegante
    if (variant === 'hero') {
        return (
            <div className="text-center mt-6">
                <div className="inline-flex items-center space-x-6 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-6 py-3">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-white">{timeLeft.days}</div>
                        <div className="text-xs text-white/80 uppercase tracking-wider">Días</div>
                    </div>
                    <div className="w-px h-8 bg-white/30"></div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-white">{timeLeft.hours}</div>
                        <div className="text-xs text-white/80 uppercase tracking-wider">Horas</div>
                    </div>
                    <div className="w-px h-8 bg-white/30"></div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-white">{timeLeft.minutes}</div>
                        <div className="text-xs text-white/80 uppercase tracking-wider">Min</div>
                    </div>
                    <div className="w-px h-8 bg-white/30"></div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-white">{timeLeft.seconds}</div>
                        <div className="text-xs text-white/80 uppercase tracking-wider">Seg</div>
                    </div>
                </div>
                
                {timeLeft.days <= 7 && (
                    <div className="mt-3">
                        <div className="text-sm text-yellow-200 font-medium" style={{ animation: 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}>
                            ⚠️ ¡Última semana para inscribirse!
                        </div>
                    </div>
                )}
            </div>
        );
    }

    // Variante standalone - para usar en otros lugares
    return (
        <div className="bg-gradient-to-br from-red-600 to-red-700 text-white rounded-lg p-4">
            <div className="text-center mb-3">
                <div className="flex items-center justify-center space-x-2">
                    <Clock className="w-5 h-5" />
                    <span className="font-semibold">Cuenta Regresiva</span>
                </div>
            </div>
            <div className="grid grid-cols-4 gap-3">
                <div className="bg-white/20 rounded-lg p-3 text-center">
                    <div className="text-xl font-bold">{timeLeft.days}</div>
                    <div className="text-xs text-red-100">Días</div>
                </div>
                <div className="bg-white/20 rounded-lg p-3 text-center">
                    <div className="text-xl font-bold">{timeLeft.hours}</div>
                    <div className="text-xs text-red-100">Horas</div>
                </div>
                <div className="bg-white/20 rounded-lg p-3 text-center">
                    <div className="text-xl font-bold">{timeLeft.minutes}</div>
                    <div className="text-xs text-red-100">Min</div>
                </div>
                <div className="bg-white/20 rounded-lg p-3 text-center">
                    <div className="text-xl font-bold">{timeLeft.seconds}</div>
                    <div className="text-xs text-red-100">Seg</div>
                </div>
            </div>
            
            {timeLeft.days <= 7 && (
                <div className="text-center mt-3">
                    <div className="text-sm font-semibold text-yellow-200">
                        ¡Última semana para inscribirse!
                    </div>
                </div>
            )}
        </div>
    );
}
