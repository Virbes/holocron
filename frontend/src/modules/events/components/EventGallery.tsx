// @ts-nocheck
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Maximize2 } from 'lucide-react';
import { LightBox } from '@/components/app/ui';
import { useState } from 'react';

import type { SlideImage } from "yet-another-react-lightbox";

interface EventGalleryProps {
    images: SlideImage[];
}

export function EventGallery({ images }: EventGalleryProps) {

    const [indexSelected, setIndexSelected] = useState(0);
    const [isOpenLightbox, setIsOpenLightbox] = useState(false);
    
    return (
        <>
            <Card className="border-0 shadow-lg">
                <CardHeader>
                    <CardTitle className="text-2xl flex items-center space-x-2">
                        <Maximize2 className="w-6 h-6" />
                        <span>Galería del Evento</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {images.map((image, index) => (
                            <div
                                key={index}
                                className="relative group cursor-pointer overflow-hidden rounded-lg"
                                onClick={() => {
                                    setIsOpenLightbox(true);
                                    setIndexSelected(index);
                                }}
                            >
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <Maximize2 className="w-8 h-8 text-white" />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>


            <LightBox
                images={images || []}
                open={isOpenLightbox}
                handler={() => setIsOpenLightbox(false)}

                index={indexSelected}
            />
        </>
    );
}
