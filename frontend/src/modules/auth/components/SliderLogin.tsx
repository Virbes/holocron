// @ts-nocheck
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react';
import { useRef } from 'react';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export const SliderLogin = () => {
    const swiperRef = useRef<{ swiper: SwiperType }>(null);

    const slides = [
        { src: "/images/sliders/login/1.webp", alt: "Slide 1" },
        { src: "/images/sliders/login/2.webp", alt: "Slide 2" },
        { src: "/images/sliders/login/3.webp", alt: "Slide 3" },
        { src: "/images/sliders/login/4.webp", alt: "Slide 4" }
    ];

    const handleSlideClick = (index: number) => {
        if (swiperRef.current && swiperRef.current.swiper) {
            swiperRef.current.swiper.slideTo(index);
        }
    };

    return (
        <div className="hidden md:flex h-screen relative slider-container">
            <Swiper
                ref={swiperRef}
                className="w-full h-full"
                modules={[Autoplay, Navigation, Pagination]}
                spaceBetween={0}
                slidesPerView={1}
                allowTouchMove={false}
                navigation={{
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                }}
                pagination={{
                    clickable: true,
                    el: '.swiper-pagination',
                    bulletClass: 'swiper-pagination-bullet',
                    bulletActiveClass: 'swiper-pagination-bullet-active',
                }}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                speed={1000}
                loop={true}
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index} className="flex items-center justify-center h-full relative">
                        {/* Subtle overlay filter */}
                        <div className="absolute inset-0 slider-overlay z-10"></div>
                        
                        {/* Image */}
                        <img 
                            src={slide.src} 
                            alt={slide.alt}
                            className="w-full h-full object-cover absolute inset-0"
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Custom Navigation Buttons */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 flex items-center gap-4">
                {/* Custom Pagination */}
                <div className="swiper-pagination">
                    <div className="flex gap-2">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                className="swiper-pagination-bullet"
                                onClick={() => handleSlideClick(index)}
                            ></button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
