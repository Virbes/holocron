import type { BaseEntity, User } from './index';

export interface EventType extends BaseEntity {
    id: number;
    name: string;
    description: string | null;
}

export interface Event extends BaseEntity {
    id: number;

    event_type: EventType;
    event_type_id: number;

    image: string | null;
    image_url: string | null;

    name: string;
    slug: string;
    event_id: string | null; // ID generado automáticamente

    description: string | null;
    detailed_description: string | null; // Descripción detallada
    prize_description: string | null; // Descripción de premiación

    location: string | null;
    place: string | null; // Lugar específico
    country: string | null;
    state: string | null;

    modality: 'fisica' | 'virtual' | null; // Modalidad
    start_date: string;
    end_date: string | null;
    start_time: string | null; // Hora de inicio

    price: number | null; // Precio
    race_type: string | null; // Tipo de carrera
    max_participants: number | null;

    completion_status: 'draft' | 'ready_to_publish' | 'published'; // Status de completitud
    completion_checks: Record<string, boolean> | null; // Checks de completitud
    completion_percentage: number | null; // Porcentaje de completitud

    extra_data: Record<string, unknown>;

    event_distances: EventDistance[];
    sponsors: EventSponsor[];
    routes: EventRoute[];
    files: EventFile[];
    prizes: EventPrize[];
    participants: Participant[];

    // Campos adicionales para eventos deportivos
    registration_deadline?: string;
    entry_fee?: number;
    prize_pool?: number;
    difficulty_level?: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
    terrain_type?: string;
    elevation_gain?: number;
    route_map_url?: string;
    gpx_file_url?: string;
    awards?: Award[];
    kit_requirements?: KitRequirement[];
    rules?: string[];
    contact_info?: ContactInfo;
    social_media?: SocialMedia;
    testimonials?: Testimonial[];
}

export interface Testimonial {
    id: number;
    name: string;
    avatar?: string;
    rating: number;
    comment: string;
    event: string;
    date: string;
}

export interface EventDistance extends BaseEntity {
    id: number;

    event: Event;
    event_id: number;

    name: string;
    category: 'virtual' | 'infantil' | 'juvenil' | 'libre' | 'master' | 'veterano' | 'capacidades_diferentes' | 'recreativa' | null;
    branch: 'varonil' | 'femenil' | 'mixto' | null;
    description: string | null;
    distance: number | null;
    extra_data: Record<string, unknown>;

    // Campos adicionales para categorías
    age_group?: string;
    gender?: string;
    time_limit?: number;
    checkpoints?: Checkpoint[];
}

export interface Sponsor {
    id: number;
    name: string;
    logo: string;
    website?: string;
    description?: string;
}

export interface Award {
    id: number;
    name: string;
    description: string;
    icon: string;
    value?: number;
}

export interface KitRequirement {
    id: number;
    name: string;
    description: string;
    is_mandatory: boolean;
    icon: string;
}

export interface Checkpoint {
    id: number;
    name: string;
    distance: number;
    description?: string;
    coordinates?: {
        lat: number;
        lng: number;
    };
}

export interface ContactInfo {
    organizer_name: string;
    email: string;
    phone?: string;
    website?: string;
}

export interface SocialMedia {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
}

export interface EventSponsor extends BaseEntity {
    id: number;
    event_id: number;
    name: string;
    logo_path: string;
    logo_url: string;
    website_url: string | null;
    sort_order: number;
    is_active: boolean;
}

export interface EventRoute extends BaseEntity {
    id: number;
    event_id: number;
    name: string;
    description: string | null;
    image_path: string | null;
    image_url: string | null;
    latitude: number | null;
    longitude: number | null;
    distance: number | null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    gps_coordinates: any | null;
}

export interface EventPrize extends BaseEntity {
    id: number;
    event_id: number;
    distance_id: number | null;
    position: string;
    prize_description: string;
    monetary_value: number | null;
    sort_order: number;
}

export interface EventFile extends BaseEntity {
    id: number;
    event_id: number;
    file_type: 'logo' | 'convocatoria' | 'event_image' | 'shirt_design' | 'medal_design' | 'promotional_design';
    file_path: string;
    file_url: string;
    original_name: string;
    file_size: string | null;
    mime_type: string | null;
    description: string | null;
    sort_order: number;
    is_active: boolean;
}

export interface Participant extends User, BaseEntity {
    event_id: number;
    distance_id: number;
    registration_date: string;
    registration_status: string;
    payment_required: boolean;
    extra_data: Record<string, unknown>;
    event: Event;
    distance: EventDistance;
}