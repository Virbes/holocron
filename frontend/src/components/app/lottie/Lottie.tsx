// @ts-nocheck
import { Lottie as LottieReact } from 'lottie-react';
import animation from '@/components/app/lottie/json/animation-1.json';

import type { } from '@/types';

interface Props {
    size?: number;
}

export const Lottie = ({ size = 100 }: Props) => {
    return (
        <LottieReact src={animation} loop style={{ width: size, height: size }} />
    )
}