// @ts-nocheck
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Quote } from 'lucide-react';

interface Testimonial {
    id: number;
    name: string;
    avatar?: string;
    rating: number;
    comment: string;
    event: string;
    date: string;
}

interface EventTestimonialsProps {
    testimonials: Testimonial[];
}

export function EventTestimonials({ testimonials }: EventTestimonialsProps) {
    if (testimonials.length === 0) {
        return null;
    }

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, index) => (
            <Star
                key={index}
                className={`w-4 h-4 ${
                    index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                }`}
            />
        ));
    };

    return (
        <Card className="border-0 shadow-lg">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl flex items-center justify-center space-x-2">
                    <Quote className="w-6 h-6 text-blue-600" />
                    <span>Experiencias de Participantes</span>
                </CardTitle>
                <CardDescription>
                    Lo que dicen quienes ya han vivido esta aventura
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((testimonial) => (
                        <Card key={testimonial.id} className="border border-gray-100 hover:border-blue-200 transition-colors">
                            <CardContent className="p-6">
                                <div className="flex items-center space-x-3 mb-4">
                                    <Avatar className="w-12 h-12">
                                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                                        <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
                                            {testimonial.name.split(' ').map(n => n[0]).join('')}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                                        <div className="flex items-center space-x-1">
                                            {renderStars(testimonial.rating)}
                                        </div>
                                    </div>
                                </div>
                                
                                <blockquote className="text-gray-700 mb-4 italic">
                                    "{testimonial.comment}"
                                </blockquote>
                                
                                <div className="text-sm text-gray-500">
                                    <div className="font-medium">{testimonial.event}</div>
                                    <div>{testimonial.date}</div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
