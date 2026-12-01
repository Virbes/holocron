// @ts-nocheck
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import Lightbox from "yet-another-react-lightbox";

import "yet-another-react-lightbox/styles.css";

import type { } from '@/types';

interface Props {
    src: string;
    alt: string;
    fallback: string;
    rounded?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'none' | 'full';
    className?: string;
    classNameFallback?: string;
    objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
    lightbox?: boolean;
}

export const Avatarx = ({ src, alt, fallback, rounded = 'full', className, classNameFallback, objectFit = 'cover', lightbox = true }: Props) => {

    const [isOpenLightbox, setIsOpenLightbox] = useState(false);


    const handleClick = () => {
        if (src) {
            setIsOpenLightbox(true)
        }
    }

    return (
        <>
            {lightbox && (
                <LightBox
                    src={src}
                    isOpenLightbox={isOpenLightbox}
                    setIsOpenLightbox={setIsOpenLightbox}
                />
            )}

            <Avatar className={cn(`cursor-pointer rounded-${rounded}`, className)} onClick={handleClick}>
                <AvatarImage src={src} alt={alt} style={{ objectFit: objectFit }} />
                <AvatarFallback className={cn("font-semibold uppercase", classNameFallback)}>
                    {fallback.split(' ').map((word) => word[0]).join('').slice(0, 2)}
                </AvatarFallback>
            </Avatar>
        </>
    )
}

interface LightBoxProps {
    src: string;
    isOpenLightbox: boolean;
    setIsOpenLightbox: (isOpen: boolean) => void;
}

const LightBox = ({ src, isOpenLightbox, setIsOpenLightbox }: LightBoxProps) => {

    if (!src) return null;

    return (
        <Lightbox
            open={isOpenLightbox}
            close={() => setIsOpenLightbox(false)}
            slides={[
                { src: src },
            ]}
            carousel={{
                finite: true,
                preload: 0
            }}

            render={{
                buttonPrev: () => null,
                buttonNext: () => null
            }}

            styles={{ container: { backgroundColor: "rgba(0, 0, 0, .85)" } }}
        />
    )
}